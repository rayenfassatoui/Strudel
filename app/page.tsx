import HeroSection from "./components/HeroSection";
import StrudelEditor from "./components/StrudelEditor";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <div className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Try It Live
          </h2>
          <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Write Strudel code and hear it instantly. Click play to start!
          </p>
          <StrudelEditor />
        </div>
      </div>
    </div>
  );
}
