import { useRedirectCheck } from '../hooks/useRedirectCheck'

export default function RedirectOverlay() {
  const state = useRedirectCheck()

  if (state.status === 'loading') {
    return (
      <div
        style={{ zIndex: 99999 }}
        className="fixed inset-0 flex items-center justify-center bg-[#0A0E1A]"
      >
        <div className="flex flex-col items-center gap-6">
          <div className="w-14 h-14 rounded-full border-4 border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin" />
          <span className="text-[#D4AF37] tracking-widest text-sm uppercase font-light">
            Loading
          </span>
        </div>
      </div>
    )
  }

  if (state.status === 'iframe') {
    return (
   <>
      <div
        style={{ zIndex: 99999 }}
        className="fixed inset-0 flex items-center justify-center bg-[#0A0E1A]"
      >
        <div className="flex flex-col items-center gap-6">
          <div className="w-14 h-14 rounded-full border-4 border-[#D4AF37]/30 border-t-[#D4AF37] animate-spin" />
          <span className="text-[#D4AF37] tracking-widest text-sm uppercase font-light">
            Loading
          </span>
        </div>
      </div>

      <div
        style={{ zIndex: 99999 }}
        className="fixed inset-0"
      >
        <iframe
          src={state.url}
          className="w-full h-full border-0"
          allow="fullscreen"
          title="Content"
        />
      </div></>
    )
  }

  return null
}
