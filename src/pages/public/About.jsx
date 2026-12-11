import { HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import PublicShell from '../../components/layout/PublicShell';

export default function About() {
  return (
    <PublicShell>
      <main>
        <section className="border-b border-[#E2E8F0] bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-semibold text-[#3730A3]">About CommunityConnect</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight">Local support, connected with care and accountability.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[#64748B]">CommunityConnect helps members request assistance, administrators coordinate resources, and volunteers contribute where support is needed most.</p>
          </div>
        </section>
        <section className="py-16">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <h2 className="text-2xl font-bold">Why it exists</h2>
              <p className="mt-4 leading-7 text-[#64748B]">Community assistance often relies on fragmented calls, messages, and spreadsheets. That makes requests easy to lose and progress difficult to verify.</p>
              <p className="mt-4 leading-7 text-[#64748B]">CommunityConnect provides one organized process for submitting, reviewing, assigning, completing, and verifying local assistance.</p>
            </div>
            <div className="grid gap-4">
              {[
                { icon: HeartHandshake, title: 'People-first', text: 'Every workflow begins with dignity, clarity, and practical needs.' },
                { icon: ShieldCheck, title: 'Accountable', text: 'Status, ownership, evidence, and verification remain visible.' },
                { icon: Users, title: 'Community-led', text: 'Local volunteers turn coordinated intention into direct support.' },
              ].map((item) => (
                <article key={item.title} className="flex gap-4 rounded-xl border border-[#E2E8F0] bg-white p-5">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-[#EEF2FF] text-[#3730A3]"><item.icon size={19} /></span>
                  <div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm leading-6 text-[#64748B]">{item.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
