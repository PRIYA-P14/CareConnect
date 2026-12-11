import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <main className="grid min-h-screen bg-[#F8FAFC] lg:grid-cols-[1fr_520px]">
      <section className="hidden flex-col justify-between bg-[#3730A3] p-10 text-white lg:flex">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10"><Heart size={17} fill="currentColor" /></span>
          <span className="font-bold">CommunityConnect</span>
        </Link>
        <div className="max-w-md">
          <p className="text-3xl font-bold leading-tight">Reliable support starts with clear coordination.</p>
          <p className="mt-4 text-sm leading-6 text-[#C7D2FE]">One place for community requests, volunteer participation, and verified outcomes.</p>
        </div>
        <p className="text-xs text-[#C7D2FE]">Community support, thoughtfully coordinated.</p>
      </section>
      <section className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#3730A3] text-white"><Heart size={17} fill="currentColor" /></span>
            <span className="text-sm font-bold">CommunityConnect</span>
          </Link>
          {title && <h1 className="text-3xl font-bold tracking-tight">{title}</h1>}
          {subtitle && <p className="mt-2 text-sm text-[#64748B]">{subtitle}</p>}
          <div className="mt-7">{children}</div>
        </div>
      </section>
    </main>
  );
}
