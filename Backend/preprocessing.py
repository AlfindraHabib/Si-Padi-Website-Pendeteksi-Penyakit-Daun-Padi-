import cv2
import numpy as np
from PIL import Image
from torchvision import transforms


class SegmentLeaf:
    """Isolasi area daun (hijau/kuning/coklat/abu-abu) dari background memakai
    masking HSV. Sama persis dengan kelas SegmentLeaf di notebook training."""

    def __call__(self, img_pil):
        img_cv = cv2.cvtColor(np.array(img_pil), cv2.COLOR_RGB2BGR)
        hsv = cv2.cvtColor(img_cv, cv2.COLOR_BGR2HSV)

        mask_green = cv2.inRange(hsv, np.array([20, 30, 30]), np.array([90, 255, 255]))
        mask_yellow = cv2.inRange(hsv, np.array([10, 30, 30]), np.array([30, 255, 255]))
        mask_brown = cv2.inRange(hsv, np.array([5, 15, 15]), np.array([25, 220, 220]))
        mask_gray = cv2.inRange(hsv, np.array([0, 0, 60]), np.array([180, 30, 200]))

        mask = cv2.bitwise_or(mask_green, mask_yellow)
        mask = cv2.bitwise_or(mask, mask_brown)
        mask = cv2.bitwise_or(mask, mask_gray)

        kernel = np.ones((5, 5), np.uint8)
        mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel)
        mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, kernel)

        result = cv2.bitwise_and(img_cv, img_cv, mask=mask)
        result_rgb = cv2.cvtColor(result, cv2.COLOR_BGR2RGB)
        return Image.fromarray(result_rgb)


# Sama persis dengan val_test_segment di notebook (tanpa augmentasi, karena ini
# untuk inferensi, bukan training).
INFERENCE_TRANSFORM = transforms.Compose([
    transforms.Resize((224, 224)),
    SegmentLeaf(),
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.450, 0.480, 0.370], std=[0.220, 0.210, 0.195]),
])


def preprocess_image(pil_image):
    """pil_image: PIL.Image (RGB) -> torch.Tensor shape (1, 3, 224, 224)"""
    pil_image = pil_image.convert('RGB')
    tensor = INFERENCE_TRANSFORM(pil_image)
    return tensor.unsqueeze(0)  # tambah batch dimension
