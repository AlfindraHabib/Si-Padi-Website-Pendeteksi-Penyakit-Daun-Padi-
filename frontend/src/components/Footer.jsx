export default function Footer() {
  return (
    <footer className="hidden md:flex items-center justify-center w-full py-8 px-container-margin border-t border-outline-variant bg-gradient-to-r from-surface-container-highest via-surface-container-high to-surface-container-highest dark:bg-surface-container-lowest mt-stack-lg">
      <p className="font-body-md text-body-md text-on-surface-variant tracking-wide flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-lg">eco</span>
        © 2026 Si Padi
        <span className="text-outline">•</span>
        Solusi Cerdas Petani Indonesia
      </p>
    </footer>
  )
}