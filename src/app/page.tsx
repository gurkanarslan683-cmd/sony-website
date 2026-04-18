import Navbar from '@/components/Navbar';
import ScrollytellingCanvas from '@/components/ScrollytellingCanvas';
import { Overlays } from '@/components/Sections';

export default function Home() {
  return (
    <main className="relative bg-[#050505] min-h-screen">
      <Navbar />
      
      {/* The background scrollytelling experience */}
      <ScrollytellingCanvas />
      
      {/* The text overlays that sync with the canvas scroll */}
      <Overlays />
      
      {/* Extra space at the bottom for the final section to "stick" a bit more if needed */}
      <div className="h-[20vh] bg-[#050505]" />
    </main>
  );
}
