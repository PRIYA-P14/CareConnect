import { ClipboardCheck, SearchCheck, UserCheck, HeartHandshake, BadgeCheck, CircleCheck } from 'lucide-react';
import PublicShell from '../../components/layout/PublicShell';

const stages = [
  { icon: ClipboardCheck, title: 'Request submitted', text: 'A member shares the need, location, category, priority, and timing.' },
  { icon: SearchCheck, title: 'Admin review', text: 'Administrators validate the request and prepare clear subtasks.' },
  { icon: UserCheck, title: 'Volunteer matching', text: 'Suitable volunteers are identified based on skills and availability.' },
  { icon: HeartHandshake, title: 'Assistance', text: 'Assigned volunteers complete the work and update progress.' },
  { icon: BadgeCheck, title: 'Evidence verification', text: 'The assigned work and supporting evidence are reviewed.' },
  { icon: CircleCheck, title: 'Completed', text: 'The request closes with a transparent completion record.' },
];

export default function HowItWorks() {
  return (
    <PublicShell>
      <main className="bg-white">
        <section className="border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-[#3730A3]">The assistance lifecycle</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight">From request to verified completion</h1>
            <p className="mx-auto mt-4 max-w-2xl text-[#64748B]">One clear process keeps every participant aligned and makes progress visible.</p>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <div className="grid gap-4 md:grid-cols-2">
              {stages.map((stage, index) => (
                <article key={stage.title} className="relative rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-white text-[#3730A3] shadow-sm"><stage.icon size={19} /></span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">Step {index + 1}</p>
                      <h2 className="mt-1 text-base font-semibold">{stage.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-[#64748B]">{stage.text}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
