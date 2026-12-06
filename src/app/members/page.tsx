import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

export default function MembersPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f3f6f2] px-6 py-16">
      <section className="w-full max-w-md rounded-3xl border border-[#e1e8e1] bg-white p-8 shadow-[0_20px_70px_rgba(27,55,39,.07)] sm:p-10">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#64736a] hover:text-[#214b3a]">
          <ArrowLeft size={16} /> Back to Crossway
        </Link>
        <div className="mt-10 grid h-12 w-12 place-items-center rounded-full bg-[#edf3ed] text-[#315b46]"><LockKeyhole size={21} /></div>
        <p className="eyebrow mt-7">Crossway community</p>
        <h1 className="mt-3 text-3xl font-medium tracking-[-.04em]">Members area</h1>
        <p className="mt-4 text-sm leading-6 text-[#69776e]">
          This private space is being prepared for our church community. Member sign-in and access requests will be available in a future release.
        </p>
        <div className="mt-8 rounded-xl bg-[#f4f7f3] p-4 text-sm leading-6 text-[#5f6e63]">
          Access will be approved by a Crossway administrator to help keep our community space safe.
        </div>
      </section>
    </main>
  );
}
