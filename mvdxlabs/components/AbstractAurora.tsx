export default function AbstractAurora() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly Morphing Signal-Orange Orb */}
      <div className="mvdx-orb-1 absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#FF4D00]/[0.09] blur-[140px]" />

      {/* Deep Ember Counter-Orb */}
      <div className="mvdx-orb-2 absolute right-1/5 bottom-1/4 h-[460px] w-[460px] rounded-full bg-orange-600/[0.07] blur-[150px]" />

      {/* Subtle Crisp Architectural Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes mvdxFloatOne {
              0%, 100% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(60px, 40px) scale(1.12); }
            }
            @keyframes mvdxFloatTwo {
              0%, 100% { transform: translate(0px, 0px) scale(1); }
              50% { transform: translate(-50px, -35px) scale(1.08); }
            }
            .mvdx-orb-1 { animation: mvdxFloatOne 16s ease-in-out infinite; }
            .mvdx-orb-2 { animation: mvdxFloatTwo 20s ease-in-out infinite; }
          `,
        }}
      />
    </div>
  );
}