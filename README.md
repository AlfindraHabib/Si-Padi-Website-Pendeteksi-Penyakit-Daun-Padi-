# TaniPintar — Web Deteksi Penyakit Padi

Struktur proyek:
```
tanipintar-web/
├── frontend/   React + Vite (Tailwind, sama persis desain dari Frontend.zip)
└── backend/    Flask API (load model EfficientNetB0 dari notebook PKM)
```

## 1. Menjalankan Backend (Flask)

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # Mac/Linux

pip install -r requirements.txt
```

**Penting:** salin file checkpoint hasil training dari notebook
`PKM_Deteksi_Penyakit_Padi_Web.ipynb` ke:
```
backend/saved_models/best_EfficientNetB0.pth
```
(Di notebook, file ini otomatis tersimpan di `CHECKPOINT_DIR` yaitu
`D:\PKM\Backend\saved_models\fixed100\best_EfficientNetB0.pth` — tinggal copy-paste
ke folder `backend/saved_models/` proyek ini, rename kalau perlu.)

Jalankan server:
```bash
python app.py
```
Server aktif di `http://localhost:5000`. Cek dengan buka `http://localhost:5000/api/health`
di browser — kalau `"status": "ok"` berarti model berhasil dimuat.

## 2. Menjalankan Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```
Buka `http://localhost:5173` di browser.

Kalau backend jalan di alamat/port lain, copy `.env.example` jadi `.env` dan ubah
`VITE_API_URL`.

## 3. Alur Data

1. Halaman **Deteksi** (`/deteksi`) — user ambil foto/upload dari galeri, preview
   ditampilkan, klik "Mulai Analisis".
2. Frontend kirim `POST /api/predict` (multipart form-data, field `image`) ke Flask.
3. Backend: buka gambar → preprocessing **Segmented** (masking HSV + resize 224×224
   + normalize, identik dengan notebook training) → inferensi model EfficientNetB0
   → hasil (kelas, confidence, semua probabilitas, info penyakit).
4. Frontend redirect ke halaman **Hasil** (`/hasil`) menampilkan diagnosis lengkap.

## 4. Endpoint API

| Method | Endpoint         | Deskripsi                                   |
|--------|------------------|----------------------------------------------|
| GET    | `/api/health`    | Cek status server & apakah model sudah dimuat |
| POST   | `/api/predict`   | Kirim gambar (`image`), dapat hasil deteksi   |

Contoh response `/api/predict`:
```json
{
  "class_key": "blast",
  "class_label": "Blas",
  "confidence": 96.42,
  "all_probabilities": { "bacterial_leaf_blight": 1.2, "blast": 96.42, "...": "..." },
  "response_time_sec": 0.183,
  "info": {
    "label": "Blas (Blast)",
    "danger_level": "Tinggi",
    "description": "...",
    "symptoms": ["..."],
    "causes": ["..."],
    "treatments": [{"title": "Fungisida", "detail": "..."}],
    "prevention": ["..."]
  }
}
```

## 5. Build untuk Produksi

Frontend:
```bash
cd frontend
npm run build       # hasil di frontend/dist, bisa di-serve statis (Nginx, Vercel, dll)
```

Backend: untuk produksi, jangan pakai `app.run(debug=True)` — gunakan WSGI server
seperti `waitress` (Windows-friendly) atau `gunicorn` (Linux):
```bash
pip install waitress
waitress-serve --port=5000 app:app
```

## 6. Catatan Penting

- **CORS** sudah diaktifkan (`flask-cors`) supaya frontend (port 5173) bisa
  memanggil backend (port 5000) saat development.
- **Preprocessing harus sama persis** dengan training (`preprocessing.py` sudah
  disalin identik dari notebook: skema *Segmented* dengan HSV masking +
  normalisasi `mean=[0.450,0.480,0.370] std=[0.220,0.210,0.195]`). Kalau nanti
  ternyata skema terbaik di notebook bukan Segmented, update `preprocessing.py`
  supaya konsisten.
- Kalau mau ganti model utama (misalnya ke ResNet50/DenseNet121 hasil eksperimen
  lain), tinggal ubah `MODEL_NAME` di `backend/app.py` dan pastikan file
  checkpoint yang sesuai ada di `saved_models/`.
- Gambar hero di halaman Beranda memakai placeholder gradient (bukan hotlink ke
  URL gambar sementara dari mockup asli) — silakan ganti dengan foto asli kalau
  ada, taruh di `frontend/public/` lalu referensikan di `Home.jsx`.
