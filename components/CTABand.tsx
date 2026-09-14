import Link from "next/link";
import { contact } from "@/lib/data";

const tel = contact.phone.replace(/[^0-9]/g, "");

export function CTABand() {
  return (
    <section className="bg-ink">
      <div className="container-px flex flex-col items-start gap-6 py-14 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Send us your list. We&apos;ll have it ready.
          </h2>
          <p className="mt-2 text-white/60">
            Same-day quotes on stock items. Will-call pickup or job-site delivery.
          </p>
        </div>
        <div className="flex flex-shrink-0 flex-wrap gap-3">
          <Link href="/contact" className="btn-primary">
            Request a Quote
          </Link>
          <a href={`tel:${tel}`} className="btn-ondark">
            Call {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
