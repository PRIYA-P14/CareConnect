import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardCheck, HeartHandshake, MapPin, ShieldCheck, Users } from 'lucide-react';
import PublicShell from '../../components/layout/PublicShell';

const features = [
  { icon: ClipboardCheck, title: 'Simple assistance requests', text: 'Share what help is needed, where it is needed, and when it matters.' },
  { icon: Users, title: 'Thoughtful volunteer matching', text: 'Coordinate the right people based on skills, location, and availability.' },
  { icon: ShieldCheck, title: 'Transparent verification', text: 'Review progress and completion evidence in one clear process.' },
];

export default function Landing() {
  return (
    <PublicShell>
      <main>
        <section className="overflow-hidden border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#3730A3]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                Community support, organized locally
              </div>
              <h1 className="mt-6 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Small Acts. <span className="text-[#3730A3]">Stronger Communities.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-[#64748B]">
                Connecting people who need help with people who are ready to make a difference.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/register" className="flex items-center justify-center gap-2 rounded-lg bg-[#3730A3] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#2e2799]">
                  Request assistance <ArrowRight size={16} />
                </Link>
                <Link to="/register" className="flex items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-5 py-3 text-sm font-semibold text-[#172033] hover:border-[#CBD5E1]">
                  Become a volunteer
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#64748B]">
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#16A34A]" /> Verified workflow</span>
                <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-[#16A34A]" /> Clear progress tracking</span>
              </div>
            </div>

            <div className="relative rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-7">
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_30px_rgba(23,32,51,.08)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Assistance request</p>
                    <p className="mt-1 text-sm font-semibold">Grocery delivery</p>
                  </div>
                  <span className="rounded-full bg-[#FEF3C7] px-2.5 py-1 text-xs font-semibold text-[#D97706]">In review</span>
                </div>
                <div className="mt-5 rounded-lg bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EEF2FF] text-[#3730A3]"><MapPin size={16} /></span>
                    <div><p className="text-xs text-[#64748B]">Location</p><p className="text-sm font-medium">Maple Street, District 4</p></div>
                  </div>
                </div>
                <div className="mt-5 flex items-center gap-3">
                  {['Review', 'Match', 'Assist', 'Verify'].map((step, index) => (
                    <div key={step} className="flex-1">
                      <div className={`h-1.5 rounded-full ${index < 2 ? 'bg-[#3730A3]' : 'bg-[#E2E8F0]'}`} />
                      <p className="mt-2 text-xs text-[#64748B]">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-4 right-5 flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-lg">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#DCFCE7] text-[#16A34A]"><HeartHandshake size={17} /></span>
                <div><p className="text-xs text-[#64748B]">Volunteer match</p><p className="text-sm font-semibold">Emily is available</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F8FAFC] py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold text-[#3730A3]">Built for real community needs</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Support that stays clear from start to finish</h2>
              <p className="mt-4 text-[#64748B]">A dependable coordination platform for members, volunteers, and community administrators.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {features.map((feature) => (
                <article key={feature.title} className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-[0_1px_3px_rgba(23,32,51,.06)]">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#EEF2FF] text-[#3730A3]"><feature.icon size={20} /></span>
                  <h3 className="mt-5 text-base font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#64748B]">{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[#E2E8F0] bg-white py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 text-center md:grid-cols-4 lg:px-8">
            {[['1,200+', 'Requests supported'], ['480+', 'Active volunteers'], ['93%', 'Completion rate'], ['18', 'Local districts']].map(([value, label]) => (
              <div key={label}><p className="text-2xl font-bold text-[#3730A3] sm:text-3xl">{value}</p><p className="mt-1 text-sm text-[#64748B]">{label}</p></div>
            ))}
          </div>
        </section>

        <section className="bg-[#3730A3]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 md:flex-row md:items-center lg:px-8">
            <div><h2 className="text-2xl font-bold text-white">Ready to strengthen your community?</h2><p className="mt-2 text-sm text-[#C7D2FE]">Join as a member or volunteer and make support easier to access.</p></div>
            <Link to="/register" className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#3730A3]">Get started <ArrowRight size={16} /></Link>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
