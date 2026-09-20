import os
import io
import time
import torch
import torch.nn.functional as F
from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image

from model import load_model, CLASSES
from preprocessing import preprocess_image
from disease_info import get_disease_info

# --------------------------------------------------------------------------
# Konfigurasi
# --------------------------------------------------------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CHECKPOINT_DIR = os.path.join(BASE_DIR, "saved_models")
MODEL_NAME = "ResNet50"
CHECKPOINT_PATH = os.path.join(CHECKPOINT_DIR, f"best_{MODEL_NAME}.pth")

MAX_UPLOAD_MB = 8
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "webp"}

DEVICE = torch.device("cuda" if torch.cuda.is_available() else "cpu")

CLASS_LABELS_ID = {
    "bacterial_leaf_blight": "Hawar Daun Bakteri",
    "blast": "Blas",
    "brown_spot": "Bercak Coklat",
    "normal": "Normal",
    "not_rice": "Bukan Daun Padi",
    "tungro": "Tungro"
}

app = Flask(__name__)
CORS(app) 
app.config["MAX_CONTENT_LENGTH"] = MAX_UPLOAD_MB * 1024 * 1024

model = None
model_load_error = None

try:
    if os.path.exists(CHECKPOINT_PATH):
        model = load_model(CHECKPOINT_PATH, base_name=MODEL_NAME, device=DEVICE)
        print(f"[OK] Model {MODEL_NAME} berhasil dimuat dari {CHECKPOINT_PATH}")
    else:
        model_load_error = (
            f"Checkpoint tidak ditemukan di '{CHECKPOINT_PATH}'. "
            f"Salin file best_{MODEL_NAME}.pth hasil training notebook ke folder "
            f"backend/saved_models/ lalu restart server."
        )
        print(f"[WARNING] {model_load_error}")
except Exception as e:
    model_load_error = f"Gagal memuat model: {e}"
    print(f"[ERROR] {model_load_error}")


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


# --------------------------------------------------------------------------
# Routes
# --------------------------------------------------------------------------
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok" if model is not None else "model_not_loaded",
        "model": MODEL_NAME,
        "device": str(DEVICE),
        "classes": CLASSES,
        "error": model_load_error,
    })


@app.route("/api/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({
            "error": "Model belum dimuat di server.",
            "detail": model_load_error,
        }), 503

    if "image" not in request.files:
        return jsonify({"error": "Tidak ada file gambar. Gunakan field form-data bernama 'image'."}), 400

    file = request.files["image"]

    if file.filename == "":
        return jsonify({"error": "Nama file kosong."}), 400

    if not allowed_file(file.filename):
        return jsonify({"error": f"Format file tidak didukung. Gunakan: {', '.join(ALLOWED_EXTENSIONS)}"}), 400

    try:
        start_time = time.time()

        img_bytes = file.read()
        pil_img = Image.open(io.BytesIO(img_bytes))

        input_tensor = preprocess_image(pil_img).to(DEVICE)

        with torch.no_grad():
            logits = model(input_tensor)
            probs = F.softmax(logits, dim=1)[0]

        pred_idx = int(torch.argmax(probs).item())
        pred_class = CLASSES[pred_idx]
        confidence = float(probs[pred_idx].item())

        all_probs = {
            CLASSES[i]: round(float(probs[i].item()) * 100, 2)
            for i in range(len(CLASSES))
        }

        elapsed = time.time() - start_time
        info = get_disease_info(pred_class)

        return jsonify({
            "class_key": pred_class,
            "class_label": CLASS_LABELS_ID.get(pred_class, pred_class),
            "confidence": round(confidence * 100, 2),
            "all_probabilities": all_probs,
            "response_time_sec": round(elapsed, 3),
            "info": info,
        })

    except Exception as e:
        return jsonify({"error": f"Gagal memproses gambar: {e}"}), 500


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
