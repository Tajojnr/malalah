"use client";
import { useEffect, useRef } from "react";

export default function Film({ name, className = "" }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    video.muted = true;
    // Play (and download) only when near the screen
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { rootMargin: "200px" });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video ref={ref} className={`object-cover ${className}`} poster={`/media/${name}.webp`} muted loop playsInline preload="none">
      <source src={`/media/${name}.webm`} type="video/webm" />
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  );
}