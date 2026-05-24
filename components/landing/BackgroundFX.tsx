export default function BackgroundFX() {
  return (
    <>
      {/* BASE */}
      <div className="fixed inset-0 -z-50 bg-[#050816]" />

      {/* TOP LIGHT */}
      <div className="fixed left-[10%] top-[0%] -z-40 h-[500px] w-[500px] rounded-full bg-[#C9A66B]/10 blur-3xl" />

      {/* RIGHT LIGHT */}
      <div className="fixed right-[0%] top-[20%] -z-40 h-[600px] w-[600px] rounded-full bg-slate-500/10 blur-3xl" />

      {/* BOTTOM LIGHT */}
      <div className="fixed bottom-[-10%] left-[20%] -z-40 h-[500px] w-[500px] rounded-full bg-white/5 blur-3xl" />

      {/* GRID */}
      <div
        className="fixed inset-0 -z-30 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize:
            "90px 90px",
        }}
      />

      {/* VIGNETTE */}
      <div className="fixed inset-0 -z-20 bg-[radial-gradient(circle_at_center,transparent_10%,#020617_100%)]" />
    </>
  )
}