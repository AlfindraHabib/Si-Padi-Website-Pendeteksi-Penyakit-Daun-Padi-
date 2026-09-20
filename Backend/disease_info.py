DISEASE_INFO = {
    "bacterial_leaf_blight": {
        "label": "Hawar Daun Bakteri (Kresek)",
        "latin": "Xanthomonas oryzae",
        "danger_level": "Sedang",
        "description": (
            "Penyakit bakteri yang menyerang daun padi, menyebabkan daun menguning "
            "mulai dari pinggir kemudian mengering. Pada bibit muda dapat menyebabkan "
            "layu total (dikenal dengan istilah kresek)."
        ),
        "symptoms": [
            "Daun menguning mulai dari bagian pinggir/tepi.",
            "Daun mengering dengan cepat setelah menguning.",
            "Bibit muda bisa layu total (kresek).",
        ],
        "causes": [
            "Bakteri terbawa air irigasi atau percikan hujan.",
            "Kelembapan tinggi dan genangan air yang lama.",
            "Luka pada daun akibat gesekan/hama mempermudah infeksi.",
        ],
        "treatments": [
            {"title": "Perlakuan Benih", "detail": "Rendam/lakukan perlakuan benih dengan bakterisida sebelum tanam."},
            {"title": "Pengairan", "detail": "Terapkan pengairan berselang (intermittent irrigation), hindari genangan lama."},
            {"title": "Sanitasi Lahan", "detail": "Bersihkan gulma di sekitar pematang sawah."},
        ],
        "prevention": [
            "Gunakan pupuk Kalium (K) yang cukup untuk memperkuat ketahanan tanaman.",
            "Gunakan benih bersertifikat/bebas patogen.",
            "Hindari pemupukan Nitrogen berlebihan.",
        ],
    },
    "blast": {
        "label": "Blas (Blast)",
        "latin": "Magnaporthe oryzae (Pyricularia oryzae)",
        "danger_level": "Tinggi",
        "description": (
            "Penyakit jamur yang menyerang daun, leher malai, dan bulir padi. Infeksi "
            "dapat terjadi di semua tahap pertumbuhan dan bisa menyebabkan kegagalan "
            "panen total terutama saat menyerang leher malai (blas leher)."
        ),
        "symptoms": [
            "Bercak berbentuk belah ketupat dengan pusat abu-abu pada daun.",
            "Pangkal malai membusuk/patah (blas leher) pada stadium lanjut.",
        ],
        "causes": [
            "Kelembapan udara tinggi (>90%).",
            "Penggunaan pupuk Nitrogen berlebihan.",
            "Spora jamur terbawa angin atau air irigasi.",
        ],
        "treatments": [
            {"title": "Fungisida", "detail": "Semprotkan fungisida berbahan aktif trisiklazol atau tebukonazol sesuai dosis anjuran."},
            {"title": "Pengairan", "detail": "Kurangi genangan air di sawah secara periodik (irigasi berselang)."},
            {"title": "Pembersihan", "detail": "Singkirkan tanaman yang terinfeksi parah untuk mencegah penularan lebih luas."},
        ],
        "prevention": [
            "Gunakan varietas tahan blas seperti Inpari 32 atau Inpari 42.",
            "Gunakan pemupukan berimbang (kurangi urea, tambah KCl).",
            "Atur jarak tanam (misalnya sistem Legowo 2:1) untuk sirkulasi udara lebih baik.",
        ],
    },
    "brown_spot": {
        "label": "Bercak Coklat (Brown Spot)",
        "latin": "Bipolaris oryzae",
        "danger_level": "Rendah",
        "description": (
            "Bercak bulat telur berwarna coklat yang muncul merata pada permukaan "
            "daun. Umumnya berkaitan dengan kondisi tanah yang kurang subur atau "
            "kekurangan unsur hara."
        ),
        "symptoms": [
            "Bercak bulat telur berwarna coklat pada permukaan daun.",
            "Bercak tersebar merata, dapat meluas jika dibiarkan.",
        ],
        "causes": [
            "Tanah kurang subur / kekurangan unsur hara (terutama Kalium dan Silika).",
            "Drainase lahan yang buruk.",
            "Benih yang kurang sehat.",
        ],
        "treatments": [
            {"title": "Pemupukan Organik", "detail": "Perbaiki kesuburan tanah dengan pupuk organik/kompos."},
            {"title": "Unsur Hara", "detail": "Pastikan ketersediaan unsur Kalium dan Silika bagi tanaman."},
            {"title": "Drainase", "detail": "Perbaiki sistem drainase lahan agar air tidak menggenang berlebihan."},
        ],
        "prevention": [
            "Gunakan benih yang sehat dan bersertifikat.",
            "Lakukan pemupukan berimbang sesuai kebutuhan tanah.",
            "Rotasi tanaman untuk menjaga kesuburan lahan.",
        ],
    },
    "tungro": {
        "label": "Tungro",
        "latin": "Rice Tungro Virus (RTV)",
        "danger_level": "Sangat Tinggi",
        "description": (
            "Penyakit virus yang ditularkan oleh wereng hijau sebagai vektor. "
            "Menyebabkan tanaman kerdil dan jumlah anakan sedikit, sehingga sangat "
            "merugikan hasil panen jika menyebar luas."
        ),
        "symptoms": [
            "Tanaman kerdil dengan jumlah anakan sedikit.",
            "Daun berubah warna menjadi kuning-oranye dari ujung ke pangkal.",
        ],
        "causes": [
            "Infeksi virus RTV yang ditularkan oleh wereng hijau (vektor).",
            "Penanaman yang tidak serempak dalam satu hamparan.",
        ],
        "treatments": [
            {"title": "Eradikasi", "detail": "Cabut dan musnahkan tanaman yang sudah terinfeksi untuk mencegah penyebaran."},
            {"title": "Kendalikan Vektor", "detail": "Kendalikan populasi wereng hijau sebagai pembawa virus."},
            {"title": "Tanam Serempak", "detail": "Lakukan penanaman serempak dalam satu hamparan untuk memutus siklus vektor."},
        ],
        "prevention": [
            "Gunakan varietas padi yang tahan terhadap tungro.",
            "Monitor populasi wereng hijau secara berkala.",
            "Koordinasi tanam serempak antar petani dalam satu wilayah.",
        ],
    },
    "normal": {
        "label": "Normal (Daun Sehat)",
        "latin": "-",
        "danger_level": "Tidak Ada",
        "description": (
            "Daun padi menunjukkan kondisi sehat tanpa gejala penyakit yang "
            "terdeteksi. Pertahankan praktik budidaya yang baik agar tanaman "
            "tetap sehat hingga panen."
        ),
        "symptoms": [
            "Daun berwarna hijau merata tanpa bercak atau perubahan warna abnormal.",
        ],
        "causes": [],
        "treatments": [
            {"title": "Perawatan Rutin", "detail": "Lanjutkan pemupukan berimbang dan pengairan sesuai fase pertumbuhan."},
        ],
        "prevention": [
            "Lakukan pemantauan tanaman secara berkala untuk deteksi dini.",
            "Jaga kebersihan lahan dari gulma dan sisa tanaman sakit.",
            "Gunakan varietas unggul dan benih bersertifikat sejak awal tanam.",
        ],
    },
    "not_rice": {
        "label": "Bukan Daun Padi",
        "latin": "-",
        "danger_level": "-",
        "description": (
            "Gambar yang diunggah terdeteksi bukan merupakan daun padi. Pastikan "
            "foto yang diambil adalah daun padi agar hasil deteksi penyakit akurat."
        ),
        "symptoms": [],
        "causes": [],
        "treatments": [],
        "prevention": [
            "Ambil foto dengan fokus pada daun padi dari jarak dekat.",
            "Pastikan pencahayaan cukup terang dan gambar tidak buram.",
        ],
    },
}


def get_disease_info(class_key):
    return DISEASE_INFO.get(class_key, DISEASE_INFO["not_rice"])
