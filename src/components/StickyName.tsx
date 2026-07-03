"use client";

export default function StickyName() {
  return (
    <div
      className="fixed right-8 bottom-0 hidden lg:flex flex-col items-center gap-4 z-40"
    >
      <span className="text-vertical text-5xl font-black text-slate-200/50 uppercase select-none tracking-tighter">
        TANVIR
      </span>
      <div className="w-px h-24 bg-accent/40"></div>
    </div>
  );
}
