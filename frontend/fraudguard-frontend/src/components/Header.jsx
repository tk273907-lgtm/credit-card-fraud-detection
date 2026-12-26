import { Menu } from "lucide-react";

export default function Header({ title, onMenu }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-white/[0.07] bg-navy-950/80 px-4 backdrop-blur sm:px-8">
      <button onClick={onMenu} className="rounded-md p-2 text-slate-300 hover:bg-white/5 lg:hidden" aria-label="Open menu">
        <Menu size={20} />
      </button>
      <h1 className="text-base font-semibold text-white">{title}</h1>
      <span className="ml-auto rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
        Demo
      </span>
    </header>
  );
}
