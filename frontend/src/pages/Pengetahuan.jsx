import { useMemo, useState } from 'react'

const DISEASES = [
  {
    key: 'blast',
    title: 'Blas (Pyricularia oryzae)',
    danger: 'Tinggi',
    dangerClass: 'bg-error-container text-on-error-container',
    icon: 'coronavirus',
    iconBg: 'bg-error-container',
    iconColor: 'text-error',
    symptom:
      'Bercak berbentuk belah ketupat dengan pusat berwarna abu-abu pada daun. Pada stadium lanjut, pangkal malai membusuk (patah leher).',
    solutions: [
      'Gunakan varietas tahan seperti Inpari 32.',
      'Hindari penggunaan pupuk Nitrogen berlebihan.',
      'Atur jarak tanam (Legowo 2:1).',
      'Aplikasi fungisida sistemik saat fase bunting dan keluar malai.',
    ],
  },
  {
    key: 'bacterial_leaf_blight',
    title: 'Hawar Daun Bakteri (Kresek)',
    danger: 'Sedang',
    dangerClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    icon: 'eco',
    iconBg: 'bg-secondary-container',
    iconColor: 'text-secondary',
    symptom:
      'Daun menguning mulai dari pinggir, kemudian mengering. Pada bibit muda menyebabkan layu total (kresek).',
    solutions: [
      'Perlakuan benih dengan bakterisida.',
      'Pengairan berselang (Intermittent irrigation).',
      'Bersihkan gulma di sekitar pematang.',
      'Gunakan pupuk K yang cukup untuk ketahanan tanaman.',
    ],
  },
  {
    key: 'tungro',
    title: 'Tungro',
    danger: 'Sangat Tinggi',
    dangerClass: 'bg-error-container text-on-error-container',
    icon: 'bug_report',
    iconBg: 'bg-primary-container',
    iconColor: 'text-on-primary',
    symptom:
      'Tanaman kerdil, jumlah anakan sedikit, dan daun berubah warna menjadi kuning oranye dari ujung ke pangkal.',
    solutions: [
      'Tanam serempak dalam satu hamparan.',
      'Kendalikan wereng hijau sebagai pembawa virus (vektor).',
      'Cabut dan musnahkan tanaman yang terinfeksi (Eradikasi).',
      'Gunakan varietas tahan tungro.',
    ],
  },
  {
    key: 'brown_spot',
    title: 'Bercak Coklat',
    danger: 'Rendah',
    dangerClass: 'bg-surface-container-highest text-on-surface-variant',
    icon: 'texture',
    iconBg: 'bg-surface-container-highest',
    iconColor: 'text-tertiary',
    symptom:
      'Bercak bulat telur berwarna coklat merata pada seluruh permukaan daun. Biasanya muncul pada tanah yang kurang subur.',
    solutions: [
      'Perbaiki kesuburan tanah dengan pupuk organik.',
      'Pastikan ketersediaan unsur Kalium dan Silika.',
      'Perbaiki sistem drainase lahan.',
      'Gunakan benih yang sehat dan bersertifikat.',
    ],
  },
  {
    key: 'sheath_blight',
    title: 'Hawar Pelepah',
    danger: 'Sedang',
    dangerClass: 'bg-tertiary-fixed-dim text-on-tertiary-fixed',
    icon: 'water_drop',
    iconBg: 'bg-tertiary-container',
    iconColor: 'text-tertiary-fixed',
    symptom:
      'Bercak keabu-abuan pada pelepah daun di dekat permukaan air, yang menyebar ke bagian atas tanaman.',
    solutions: [
      'Kurangi kerapatan tanaman (jarak tanam lebar).',
      'Aplikasi agens hayati seperti Trichoderma.',
      'Hindari penggunaan air irigasi yang terkontaminasi jerami sakit.',
      'Aplikasi fungisida berbahan aktif validamisin jika serangan meningkat.',
    ],
  },
]

export default function Pengetahuan() {
  const [search, setSearch] = useState('')
  const [openKey, setOpenKey] = useState(null)

  const filtered = useMemo(() => {
    const term = search.toLowerCase()
    return DISEASES.filter((d) => d.title.toLowerCase().includes(term))
  }, [search])

  return (
    <div className="max-w-4xl mx-auto px-container-margin py-stack-lg pb-32">
      <div className="mb-stack-lg">
        <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Pusat Pengetahuan</h2>
        <p className="font-body-md text-on-surface-variant mb-6">
          Pelajari gejala dan solusi penanganan penyakit padi untuk hasil panen yang lebih baik.
        </p>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-outline">search</span>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-14 pl-12 pr-4 bg-surface-container-lowest border-2 border-outline-variant rounded-xl focus:border-primary focus:ring-0 transition-all font-body-md"
            placeholder="Cari penyakit padi..."
            type="text"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map((d) => {
          const isOpen = openKey === d.key
          return (
            <div
              key={d.key}
              className="bg-surface-container-low rounded-xl overflow-hidden shadow-sm transition-all border border-transparent hover:border-outline-variant"
            >
              <button
                onClick={() => setOpenKey(isOpen ? null : d.key)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${d.iconBg}`}>
                    <span className={`material-symbols-outlined ${d.iconColor}`}>{d.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-headline-md text-headline-md text-primary">{d.title}</h3>
                    {/* <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${d.dangerClass}`}>
                      Tingkat Bahaya: {d.danger}
                    </span> */}
                  </div>
                </div>
                <span
                  className="material-symbols-outlined transition-transform duration-300"
                  style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                  expand_more
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6">
                  <div className="pt-2 space-y-4 border-t border-outline-variant/30">
                    <div>
                      <h4 className="font-label-lg text-primary mb-1">Gejala:</h4>
                      <p className="font-body-md text-on-surface-variant">{d.symptom}</p>
                    </div>
                    <div>
                      <h4 className="font-label-lg text-primary mb-1">Manajemen &amp; Solusi:</h4>
                      <ul className="list-disc list-inside font-body-md text-on-surface-variant space-y-1">
                        {d.solutions.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {filtered.length === 0 && (
          <p className="text-center text-on-surface-variant py-8">
            Tidak ada penyakit yang cocok dengan pencarian "{search}".
          </p>
        )}
      </div>

      {/* Featured Section */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-primary-container text-on-primary-container p-6 rounded-2xl flex flex-col justify-between h-48 relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="font-headline-md text-headline-md">Deteksi Cepat</h4>
            <p className="font-body-md opacity-80">Gunakan kamera untuk identifikasi penyakit secara instan.</p>
          </div>
          <a
            href="/deteksi"
            className="w-fit bg-secondary-container text-on-secondary-container px-6 py-2 rounded-full font-button active:scale-95 transition-transform flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">photo_camera</span>
            Buka Kamera
          </a>
          <div className="absolute -right-8 -bottom-8 opacity-20">
            <span className="material-symbols-outlined text-[120px]">psychology</span>
          </div>
        </div>
        {/* <div className="bg-surface-container-high p-6 rounded-2xl flex flex-col justify-between h-48 border border-outline-variant/50">
          <div>
            <h4 className="font-headline-md text-headline-md text-primary">Konsultasi Ahli</h4>
            <p className="font-body-md text-on-surface-variant">Hubungi penyuluh pertanian terdekat di area Anda.</p>
          </div>
          <button className="w-fit border-2 border-primary text-primary px-6 py-2 rounded-full font-button active:scale-95 transition-transform">
            Hubungi Kami
          </button>
        </div> */}
      </div>
    </div>
  )
}
