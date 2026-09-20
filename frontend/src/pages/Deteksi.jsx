import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { predictImage } from '../api.js'

export default function Deteksi() {
  const [imageFile, setImageFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState(null)

  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [cameraError, setCameraError] = useState(null)

  const galleryInputRef = useRef(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)
  const navigate = useNavigate()

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setErrorMsg('File yang dipilih bukan gambar.')
      return
    }

    setErrorMsg(null)
    setImageFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  function resetPreview() {
    setImageFile(null)
    setPreviewUrl(null)
    setErrorMsg(null)
    if (galleryInputRef.current) galleryInputRef.current.value = ''
  }

  function stopCameraStream() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }

  async function openCamera() {
    setCameraError(null)
    setIsCameraOpen(true)

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Browser ini tidak mendukung akses kamera langsung.')
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
    } catch (err) {
      setCameraError(
        'Tidak bisa mengakses kamera. Pastikan Anda mengizinkan akses kamera pada browser.'
      )
    }
  }

  function closeCamera() {
    stopCameraStream()
    setIsCameraOpen(false)
    setCameraError(null)
  }

  function capturePhoto() {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas || !video.videoWidth) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

    canvas.toBlob((blob) => {
      if (!blob) return
      const file = new File([blob], `foto-padi-${Date.now()}.jpg`, { type: 'image/jpeg' })
      setErrorMsg(null)
      setImageFile(file)
      setPreviewUrl(URL.createObjectURL(file))
      closeCamera()
    }, 'image/jpeg', 0.92)
  }

  useEffect(() => {
    return () => stopCameraStream()
  }, [])

  async function handleAnalyze() {
    if (!imageFile) return
    setIsLoading(true)
    setErrorMsg(null)
    try {
      const result = await predictImage(imageFile)
      navigate('/hasil', { state: { result, previewUrl } })
    } catch (err) {
      const detail =
        err.response?.data?.error || err.message || 'Terjadi kesalahan tak terduga.'
      setErrorMsg(`Gagal menganalisis gambar: ${detail}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex-grow w-full max-w-xl md:max-w-3xl lg:max-w-6xl mx-auto px-container-margin py-stack-lg pb-32 lg:pb-16">
      {/* Hidden native input for gallery selection */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />

      <section className="mb-stack-lg lg:text-center">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">
          Deteksi Penyakit Padi
        </h2>
        <p className="text-on-surface-variant font-body-md lg:max-w-xl lg:mx-auto">
          Ambil foto tanaman padi Anda untuk mendapatkan diagnosa instan dan solusi cerdas.
        </p>
      </section>

      <div className="space-y-gutter lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:items-start">
        <div className="space-y-gutter lg:col-span-2">
        {/* Upload Options */}
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={openCamera}
            className="flex flex-col items-center justify-center p-6 bg-primary-container text-on-primary rounded-xl shadow-sm hover:opacity-90 active:scale-95 md:hover:scale-[1.02] transition-all min-h-[140px] md:min-h-[160px]"
          >
            <span
              className="material-symbols-outlined text-[40px] md:text-[48px] mb-2"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              photo_camera
            </span>
            <span className="font-button text-button">Ambil Foto</span>
          </button>
          <button
            onClick={() => galleryInputRef.current?.click()}
            className="flex flex-col items-center justify-center p-6 bg-surface-container-highest text-primary border-2 border-primary/10 rounded-xl shadow-sm hover:bg-surface-container-high md:hover:scale-[1.02] active:scale-95 transition-all min-h-[140px] md:min-h-[160px]"
          >
            <span
              className="material-symbols-outlined text-[40px] md:text-[48px] mb-2"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              photo
            </span>
            <span className="font-button text-button">Galeri</span>
          </button>
        </div>

        {/* Preview Area */}
        <div
          className={`relative group mt-gutter overflow-hidden rounded-xl bg-surface-container-low border-2 min-h-[320px] md:min-h-[400px] lg:min-h-[460px] flex flex-col items-center justify-center transition-all duration-500 ${
            previewUrl ? 'border-solid border-primary' : 'border-dashed border-outline-variant'
          }`}
        >
          {!previewUrl && (
            <div className="text-center p-8">
              <div className="w-24 h-24 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-soft">
                <span className="material-symbols-outlined text-outline text-[48px]">image</span>
              </div>
              <p className="text-on-surface-variant font-body-md max-w-[200px] mx-auto">
                Belum ada foto yang dipilih untuk dianalisis.
              </p>
            </div>
          )}

          {previewUrl && (
            <div className="absolute inset-0 w-full h-full">
              <img className="w-full h-full object-cover" src={previewUrl} alt="Preview daun padi" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <button
                onClick={resetPreview}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
          )}
        </div>

        {errorMsg && (
          <div className="bg-error-container text-on-error-container p-4 rounded-lg text-sm">
            {errorMsg}
          </div>
        )}

        {/* Action Button */}
        {previewUrl && (
          <div className="mt-stack-lg">
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="w-full py-5 bg-secondary-container text-on-secondary-container font-headline-md text-headline-md rounded-xl shadow-md flex items-center justify-center gap-3 active:scale-105 transition-transform duration-300 disabled:opacity-60 disabled:active:scale-100"
            >
              {isLoading ? (
                <>
                  <span className="material-symbols-outlined animate-spin">progress_activity</span>
                  Menganalisis...
                </>
              ) : (
                <>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    neurology
                  </span>
                  Mulai Analisis
                </>
              )}
            </button>
            <p className="text-center text-label-lg font-label-lg text-on-surface-variant mt-4 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              Hasil diproses secara aman menggunakan AI
            </p>
          </div>
        )}

        </div>

        {/* Instructions */}
        <div className="mt-stack-lg lg:mt-0 bg-surface-container-low p-container-margin rounded-xl lg:col-span-1 lg:sticky lg:top-8">
          <h3 className="font-label-lg text-label-lg text-primary uppercase tracking-wider mb-4">
            Tips Foto yang Baik
          </h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-[20px]">light_mode</span>
              <p className="font-body-md text-on-surface-variant">
                Pastikan pencahayaan cukup terang (sinar matahari).
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-[20px]">center_focus_strong</span>
              <p className="font-body-md text-on-surface-variant">
                Ambil foto bagian daun yang terkena penyakit dari dekat.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-[20px]">filter_center_focus</span>
              <p className="font-body-md text-on-surface-variant">
                Pastikan gambar fokus dan tidak kabur.
              </p>
            </li>
          </ul>
        </div>
      </div>

      {/* Live Webcam Modal */}
      {isCameraOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-surface-container-low rounded-xl w-full max-w-lg overflow-hidden">
            <div className="flex items-center justify-between p-4">
              <h3 className="font-headline-md text-headline-md text-on-surface">Ambil Foto</h3>
              <button
                onClick={closeCamera}
                className="p-2 rounded-full hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="relative bg-black aspect-[3/4] md:aspect-video w-full flex items-center justify-center">
              {cameraError ? (
                <p className="text-white text-center p-6 font-body-md">{cameraError}</p>
              ) : (
                <video ref={videoRef} className="w-full h-full object-cover" playsInline muted />
              )}
            </div>
            <canvas ref={canvasRef} className="hidden" />

            <div className="p-4 flex items-center justify-center gap-4">
              <button
                onClick={closeCamera}
                className="px-6 py-3 rounded-xl bg-surface-container-highest text-on-surface font-button text-button"
              >
                Batal
              </button>
              {!cameraError && (
                <button
                  onClick={capturePhoto}
                  className="px-8 py-3 rounded-xl bg-primary-container text-on-primary font-button text-button flex items-center gap-2"
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    photo_camera
                  </span>
                  Jepret
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
