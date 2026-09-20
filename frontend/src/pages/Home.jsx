import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="relative pb-24 md:pb-0">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 px-container-margin">
        <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-secondary-container/30 organic-blob blur-3xl opacity-60 translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-primary-fixed/20 organic-blob blur-3xl opacity-50 -translate-x-1/4 translate-y-1/4" />

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-stack-lg">
          <div className="flex-1 text-center md:text-left">
            <span className="inline-block px-4 py-1.5 mb-6 bg-secondary-container text-on-secondary-container font-label-lg text-label-lg rounded-full">
              Teknologi AI Terbaru
            </span>
            <h1 className="font-display-lg text-display-lg text-primary mb-6 leading-[1.1]">
              Solusi Cerdas <br className="hidden md:block" />
              Diagnosa Penyakit Padi
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-xl mx-auto md:mx-0">
              Deteksi penyakit tanaman padi Anda dengan cepat dan akurat menggunakan
              kecerdasan buatan. Lindungi hasil panen Anda dari ancaman hama dan penyakit
              sejak dini.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/deteksi"
                className="px-10 py-4 bg-primary text-on-primary font-button text-button rounded-full shadow-lg hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                Mulai Deteksi
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              <Link
                to="/pengetahuan"
                className="px-10 py-4 bg-surface text-primary border-2 border-primary/20 font-button text-button rounded-full hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
              >
                Pengetahuan
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full max-w-lg md:max-w-none relative mt-12 md:mt-0">
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white h-[450px] flex items-center justify-center">
              <img
                src="/hero-padi2.jpg"
                alt="Tanaman padi sehat"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 glass-effect p-6 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-on-primary shadow-lg shrink-0">
                  <span className="material-symbols-outlined">check_circle</span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-primary">Diagnosa Berhasil</p>
                  <p className="text-sm text-on-surface-variant">Blas terdeteksi (Akurasi 98%)</p>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-tertiary-fixed rounded-2xl -z-10 rotate-12" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-4 border-secondary-fixed/30 rounded-full -z-10" />
          </div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-24 px-container-margin bg-surface-container-low/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Kenapa Memilih Si Padi?
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto font-body-md text-body-md">
              Sistem kami dirancang khusus untuk memahami kondisi pertanian di Indonesia
              dengan dukungan data penyakit tanaman padi yang komprehensif.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <FeatureCard
              bg="bg-primary-fixed"
              iconColor="text-primary"
              icon="photo_camera"
              title="Deteksi Cepat"
              desc="Cukup unggah foto daun padi yang terkena penyakit, sistem kami akan menganalisis dalam hitungan detik."
            />
            <FeatureCard
              bg="bg-secondary-container"
              iconColor="text-on-secondary-container"
              icon="verified"
              title="Solusi Akurat"
              desc="Dapatkan diagnosis yang akurat beserta rekomendasi penanganan sesuai standar pertanian nasional."
              highlight
            />
            <FeatureCard
              bg="bg-tertiary-fixed"
              iconColor="text-on-tertiary-fixed"
              icon="menu_book"
              title="Panduan Ahli"
              desc="Akses ke perpustakaan pengetahuan tentang pencegahan hama dan penyakit padi."
            />
          </div>
        </div>
      </section>

      {/* Step-by-Step */}
      <section className="py-24 px-container-margin overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              Cara Kerja Si Padi
            </h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto font-body-md text-body-md">
              Hanya 3 langkah mudah untuk mengidentifikasi kesehatan padi Anda.
            </p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-primary-fixed/40 -translate-y-1/2 z-0" />
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 relative z-10">
              <Step icon="upload_file" number="1" title="Unggah Foto" desc="Ambil foto daun padi yang sakit dengan jelas dari jarak dekat." />
              <Step icon="psychology" number="2" title="Proses Analisis" desc="AI kami menganalisis pola gejala pada daun secara otomatis." />
              <Step icon="task_alt" number="3" title="Dapatkan Hasil" desc="Lihat nama penyakit, tingkat bahaya, dan cara menanganinya." />
            </div>
          </div>
          <div className="mt-20 text-center">
            <Link
              to="/deteksi"
              className="px-12 py-5 bg-secondary-container text-on-secondary-container font-button text-button rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 active:scale-95 inline-flex items-center gap-3"
            >
              Mulai Sekarang
              <span className="material-symbols-outlined">rocket_launch</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-container-margin">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-primary via-primary to-primary-container rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center gap-12 shadow-2xl">
          {/* Decorative blobs */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-white organic-blob" />
            <div className="absolute -bottom-1/3 -left-1/4 w-[400px] h-[400px] bg-secondary-fixed organic-blob" />
          </div>
          <div className="absolute top-8 right-8 w-24 h-24 border-4 border-white/20 rounded-full hidden md:block" />

          <div className="flex-1 relative z-10">
            <span className="inline-block px-4 py-1.5 mb-4 bg-white/15 backdrop-blur-sm text-on-primary font-label-lg text-label-lg rounded-full border border-white/20">
              Bergabung Gratis
            </span>
            <h2 className="font-display-lg text-display-lg text-on-primary mb-6 leading-tight">
              Siap Melindungi Panen Anda?
            </h2>
            <p className="text-on-primary/80 font-body-lg text-body-lg mb-stack-lg max-w-xl">
              Bergabunglah dengan petani Indonesia lainnya yang telah beralih ke cara
              cerdas dalam merawat tanaman padi.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border border-white/10 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-secondary-fixed text-3xl">verified_user</span>
                <div>
                  <p className="text-on-primary font-bold">Akurat</p>
                  <p className="text-on-primary/60 text-sm">Berbasis AI Terlatih</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl flex items-center gap-4 border border-white/10 hover:bg-white/15 hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-secondary-fixed text-3xl">bolt</span>
                <div>
                  <p className="text-on-primary font-bold">Cepat</p>
                  <p className="text-on-primary/60 text-sm">Hasil dalam Hitungan Detik</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ bg, iconColor, icon, title, desc, highlight }) {
  return (
    <div
      className={`group p-stack-md rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border flex flex-col items-center text-center ${
        highlight
          ? 'bg-secondary-container/20 border-secondary-fixed/30'
          : 'bg-surface-container-lowest border-outline-variant/30'
      }`}
    >
      <div className={`w-16 h-16 ${bg} flex items-center justify-center rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
        <span className={`material-symbols-outlined ${iconColor} text-4xl`}>{icon}</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-primary mb-4">{title}</h3>
      <p className="text-on-surface-variant font-body-md text-body-md leading-relaxed">{desc}</p>
    </div>
  )
}

function Step({ icon, number, title, desc }) {
  return (
    <div className="flex-1 flex flex-col items-center text-center group w-full">
      <div className="w-20 h-20 bg-surface rounded-full border-4 border-primary flex items-center justify-center shadow-lg mb-6 group-hover:bg-primary group-hover:text-on-primary transition-all duration-300 relative">
        <span className="material-symbols-outlined text-4xl">{icon}</span>
        <span className="absolute -top-2 -right-2 w-8 h-8 bg-secondary-fixed text-on-secondary-fixed rounded-full flex items-center justify-center font-bold text-sm">
          {number}
        </span>
      </div>
      <h4 className="font-headline-md text-headline-md text-primary mb-2">{title}</h4>
      <p className="text-on-surface-variant font-body-md text-body-md">{desc}</p>
    </div>
  )
}
