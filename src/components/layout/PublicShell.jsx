import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, ArrowRight } from 'lucide-react';

export default function PublicShell({ children }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About' },
    { to: '/how-it-works', label: 'How It Works' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#172033]">
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0]/90 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3730A3] text-white">
              <Heart size={17} fill="currentColor" />
            </span>
            <span className="text-[15px] font-bold tracking-tight">CommunityConnect</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium ${isActive ? 'bg-[#EEF2FF] text-[#3730A3]' : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#172033]'}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button onClick={() => navigate('/login')} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#64748B] hover:text-[#172033]">Sign in</button>
            <button onClick={() => navigate('/register')} className="flex items-center gap-1.5 rounded-lg bg-[#3730A3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#2e2799]">
              Get started <ArrowRight size={15} />
            </button>
          </div>

          <button onClick={() => setOpen((value) => !value)} className="rounded-lg p-2 text-[#64748B] md:hidden" aria-label="Toggle navigation">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {open && (
          <div className="border-t border-[#E2E8F0] bg-white px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#64748B]">
                  {item.label}
                </NavLink>
              ))}
              <button onClick={() => { setOpen(false); navigate('/login'); }} className="mt-2 rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-sm font-semibold">Sign in</button>
              <button onClick={() => { setOpen(false); navigate('/register'); }} className="mt-1 rounded-lg bg-[#3730A3] px-3 py-2.5 text-sm font-semibold text-white">Get started</button>
            </nav>
          </div>
        )}
      </header>

      {children}

      <footer className="border-t border-[#E2E8F0] bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:grid-cols-2 lg:px-8 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#3730A3] text-white"><Heart size={15} fill="currentColor" /></span>
              <span className="font-bold">CommunityConnect</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-6 text-[#64748B]">A trusted way to connect community needs with reliable local support.</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Platform</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#64748B]">
              <Link to="/how-it-works" className="hover:text-[#3730A3]">How it works</Link>
              <Link to="/register" className="hover:text-[#3730A3]">Become a volunteer</Link>
              <Link to="/register" className="hover:text-[#3730A3]">Request assistance</Link>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold">Company</p>
            <div className="mt-3 flex flex-col gap-2 text-sm text-[#64748B]">
              <Link to="/about" className="hover:text-[#3730A3]">About</Link>
              <Link to="/login" className="hover:text-[#3730A3]">Sign in</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-[#E2E8F0]">
          <div className="mx-auto max-w-7xl px-5 py-5 text-xs text-[#64748B] lg:px-8">© 2026 CommunityConnect. Community support, thoughtfully coordinated.</div>
        </div>
      </footer>
    </div>
  );
}
