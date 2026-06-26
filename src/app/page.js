"use client";

import Hero from "@/components/Hero";
import Hosts from "@/components/Hosts";
import YTChannelVideos from "@/components/YTchannelVideos";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dotted-pattern">
      <Hero />
      <Hosts />
      <YTChannelVideos />
    </div>
  );
}
