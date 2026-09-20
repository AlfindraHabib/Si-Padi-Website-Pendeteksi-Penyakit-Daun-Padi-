import torch
import torch.nn as nn
from torchvision import models as tv_models

CLASSES = [
    'bacterial_leaf_blight',
    'blast',
    'brown_spot',
    'normal',
    'not_rice',
    'tungro',
    
]

NUM_CLASSES = len(CLASSES)


def _build_head(in_feat, num_classes):
    return nn.Sequential(
        nn.Dropout(0.30),
        nn.Linear(in_feat, 512),
        nn.BatchNorm1d(512),
        nn.ReLU(),
        nn.Dropout(0.20),
        nn.Linear(512, 256),
        nn.BatchNorm1d(256),
        nn.ReLU(),
        nn.Dropout(0.10),
        nn.Linear(256, num_classes),
    )


def build_model(base_name, num_classes=NUM_CLASSES, pretrained=False):
    """
    pretrained=False karena saat load checkpoint hasil training, kita akan
    menimpa semua weight lewat load_state_dict. pretrained hanya perlu True
    kalau model dipakai untuk training ulang dari awal (bukan kasus di backend).
    """
    weights_arg = 'IMAGENET1K_V1' if pretrained else None

    if base_name == 'EfficientNetB0':
        model = tv_models.efficientnet_b0(weights=weights_arg)
        in_feat = model.classifier[1].in_features
        model.classifier = _build_head(in_feat, num_classes)

    elif base_name == 'ResNet50':
        model = tv_models.resnet50(weights=weights_arg)
        in_feat = model.fc.in_features
        model.fc = _build_head(in_feat, num_classes)

    elif base_name == 'DenseNet121':
        model = tv_models.densenet121(weights=weights_arg)
        in_feat = model.classifier.in_features
        model.classifier = _build_head(in_feat, num_classes)

    else:
        raise ValueError(f'Model tidak dikenal: {base_name}')

    return model


def load_model(checkpoint_path, base_name='EfficientNetB0', device='cpu'):
    """Bangun arsitektur lalu load bobot dari checkpoint (.pth) hasil training."""
    model = build_model(base_name, NUM_CLASSES, pretrained=False)
    ckpt = torch.load(checkpoint_path, map_location=device)

    # Mendukung 2 format checkpoint: dict dengan key 'model_state_dict' (format
    # notebook PKM) ATAU state_dict polos.
    state_dict = ckpt.get('model_state_dict', ckpt) if isinstance(ckpt, dict) else ckpt
    model.load_state_dict(state_dict)
    model.to(device)
    model.eval()
    return model
