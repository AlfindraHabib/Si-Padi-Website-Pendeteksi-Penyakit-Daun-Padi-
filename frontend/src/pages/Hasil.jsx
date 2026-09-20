import { useEffect, useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'

const DANGER_STYLES = {
  'Sangat Tinggi': 'bg-error-container text-on-error-container',
  Tinggi: 'bg-error-container text-on-error-container',
  Sedang: 'bg-tertiary-fixed text-on-tertiary-fixed',
  Rendah: 'bg-surface-container-highest text-on-surface-variant',
  'Tidak Ada': 'bg-secondary-container text-on-secondary-container',
  '-': 'bg-surface-variant text-on-surface-variant',
}

export default function Hasil() {
  const location = useLocation()
  const navigate = useNavigate()
  const { result, previewUrl } = location.state || {}

  const [animatedWidth, setAnimatedWidth] = useState(0)

  useEffect(() => {
    if (!result) {
      navigate('/deteksi', { replace: true })
      return
    }
    const t = setTimeout(() => setAnimatedWidth(result.confidence), 100)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result])

  if (!result) return null

  const info = result.info || {}
  const dangerClass = DANGER_STYLES[info.danger_level] || DANGER_STYLES['-']

  return (
    <div className="max-w-7xl mx-auto px-container-margin py-stack-lg pb-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div className="lg:col-span-8 space-y-gutter">
          {/* Header Card */}
          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_4px_20px_rgba(21,66,18,0.1)] border border-outline-variant/30">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/3 aspect-square rounded-lg overflow-hidden bg-surface-container-low">
                {previewUrl ? (
                  <img className="w-full h-full object-cover" src={previewUrl} alt="Daun yang dianalisis" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="material-symbols-outlined text-outline text-5xl">image</span>
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-center">
                {/* <span className={`px-3 py-1 rounded-full w-fit font-label-lg text-label-lg mb-2 ${dangerClass}`}>
                  Tingkat Bahaya: {info.danger_level || '-'}
                </span> */}
                <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
                  Hasil Diagnosis: {result.class_label}
                </h1>
                {info.latin && info.latin !== '-' && (
                  <p className="text-on-surface-variant mb-4">
                    <span className="italic">{info.latin}</span>
                  </p>
                )}
                <div className="bg-surface-container-low p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-label-lg text-label-lg text-on-surface-variant uppercase tracking-wider">
                      Akurasi Deteksi
                    </span>
                    <span className="font-headline-md text-headline-md text-primary">
                      {result.confidence}%
                    </span>
                  </div>
                  <div className="w-full bg-surface-variant rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${animatedWidth}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Deskripsi */}
          {info.description && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <span className="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-lg">info</span>
                  <h2 className="font-headline-md text-headline-md">Informasi Penyakit</h2>
                </div>
                <p className="text-on-surface-variant">{info.description}</p>
              </div>

              {info.causes?.length > 0 && (
                <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/20 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="material-symbols-outlined text-tertiary bg-tertiary-fixed p-2 rounded-lg">science</span>
                    <h2 className="font-headline-md text-headline-md">Penyebab</h2>
                  </div>
                  <ul className="space-y-2 text-on-surface-variant">
                    {info.causes.map((c, i) => (
                      <li key={i} className="flex gap-2 items-start">
                        <span className="text-primary font-bold">•</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Solutions */}
          {info.treatments?.length > 0 && (
            <div className="bg-surface-container-highest p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-secondary bg-secondary-fixed p-2 rounded-lg">medical_services</span>
                <h2 className="font-headline-md text-headline-md">Langkah Pengobatan</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {info.treatments.map((t, i) => (
                  <div key={i} className="bg-surface p-4 rounded-lg border-l-4 border-primary shadow-sm">
                    <h3 className="font-label-lg text-label-lg text-primary mb-1 uppercase">{t.title}</h3>
                    <p className="text-body-md">{t.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {info.prevention?.length > 0 && (
            <div className="bg-surface-container-highest p-6 rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-symbols-outlined text-primary bg-primary-fixed p-2 rounded-lg">verified_user</span>
                <h2 className="font-headline-md text-headline-md">Tips Pencegahan</h2>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {info.prevention.map((p, i) => (
                  <div key={i} className="flex items-center gap-4 bg-surface-container-lowest p-4 rounded-lg border border-outline-variant/30">
                    <span className="material-symbols-outlined text-primary">eco</span>
                    <span className="text-body-md">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-gutter">
          <div className="sticky top-24 space-y-gutter">
            <Link
              to="/deteksi"
              className="w-full h-16 bg-primary text-on-primary rounded-xl font-button text-button shadow-lg flex items-center justify-center gap-3 active:scale-[0.98] transition-all hover:brightness-110"
            >
              <span className="material-symbols-outlined">photo_camera</span>
              Deteksi Lagi
            </Link>

            {/* <div className="bg-secondary-container p-6 rounded-xl border border-secondary/20">
              <h3 className="font-headline-md text-headline-md text-on-secondary-container mb-2">
                Butuh Bantuan?
              </h3>
              <p className="text-on-secondary-container/80 mb-4">
                Hubungi penyuluh pertanian terdekat atau gunakan fitur konsultasi ahli.
              </p>
              <button className="flex items-center justify-center w-full bg-on-secondary-container text-white py-3 rounded-lg font-label-lg text-label-lg gap-2">
                <span className="material-symbols-outlined text-[20px]">chat</span>
                Tanya Ahli
              </button>
            </div> */}

            {/* Semua probabilitas kelas */}
            <div className="bg-surface-container-high p-6 rounded-xl">
              <span className="font-headline-md text-headline-md block mb-4">Detail Probabilitas</span>
              <div className="space-y-3">
                {result.all_probabilities &&
                  Object.entries(result.all_probabilities)
                    .sort((a, b) => b[1] - a[1])
                    .map(([key, val]) => (
                      <div key={key}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-on-surface-variant capitalize">{key.replace(/_/g, ' ')}</span>
                          <span className="font-bold">{val}%</span>
                        </div>
                        <div className="w-full bg-surface-variant rounded-full h-2 overflow-hidden">
                          <div className="bg-secondary h-full rounded-full" style={{ width: `${val}%` }} />
                        </div>
                      </div>
                    ))}
              </div>
              {typeof result.response_time_sec === 'number' && (
                <p className="text-xs text-on-surface-variant italic mt-4">
                  Waktu proses: {result.response_time_sec}s
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
