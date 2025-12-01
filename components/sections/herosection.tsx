import Novatrix from "../ui/novatrix-background";
export default function HeroSection() {
  return (
    <div
      className="h-screen relative"
      style={{
        maskImage: "linear-gradient(to bottom, black 85%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 85%, transparent 100%)",
      }}
    >
      {/* <BlackWhiteLinePattern /> */}
      <Novatrix
        color={[0.992, 0.765, 0.518]}
        speed={1.0}
        amplitude={0.1}
        mouseReact={true}
      />
      <div
        className="absolute text-3xl sm:text-4xl md:text-5xl text-white font-extrabold 
                    bottom-12 md:bottom-16
                    right-2 sm:right-4 md:right-5 
                    flex flex-col h-min border-0 p-2 sm:p-3 md:p-4 rounded-lg text-right"
      >
        <span>Making Informed</span>
        <span className="flex justify-end mt-1">Decisions</span>
      </div>
    </div>
  );
}
