"use client";

import { useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import {
  projectTypes,
  finishes,
  colors,
  sizes,
  addOns,
  defaultBuild,
  steps,
  stepMeta,
  priceFor,
  priceLabel,
  buildSummary,
  type BuildState,
  type Finish,
  type SurfaceColor,
} from "@/lib/configurator";
import {
  DrivewayIcon,
  PatioIcon,
  WalkwayIcon,
  BackyardIcon,
  CheckIcon,
  ArrowIcon,
} from "@/components/ui/icons";

const typeIcons: Record<string, typeof DrivewayIcon> = {
  driveway: DrivewayIcon,
  patio: PatioIcon,
  walkway: WalkwayIcon,
  backyard: BackyardIcon,
};

// CSS-rendered concrete finish. Swap to a real photo by setting finish.photo.
function surfaceStyle(finish: Finish, color: SurfaceColor): CSSProperties {
  if (finish.photo) {
    return { backgroundImage: `url(${finish.photo})`, backgroundSize: "cover", backgroundPosition: "center" };
  }
  const base: CSSProperties = { backgroundColor: color.hex };
  switch (finish.pattern) {
    case "broom":
      return { ...base, backgroundImage: "repeating-linear-gradient(90deg, rgba(0,0,0,.06) 0 1px, transparent 1px 7px)" };
    case "stained":
      return { ...base, backgroundImage: "radial-gradient(rgba(255,255,255,.10) 32%, transparent 33%)", backgroundSize: "24px 24px" };
    case "exposed":
      return { ...base, backgroundImage: "radial-gradient(rgba(255,255,255,.22) 1.4px, transparent 1.6px), radial-gradient(rgba(0,0,0,.20) 1.4px, transparent 1.6px)", backgroundSize: "9px 9px, 13px 13px" };
    case "stamped":
      return { ...base, backgroundImage: `repeating-linear-gradient(0deg, ${color.joint} 0 2px, transparent 2px 52px), repeating-linear-gradient(90deg, ${color.joint} 0 2px, transparent 2px 78px)` };
    case "pavers":
      return { ...base, backgroundImage: `repeating-linear-gradient(0deg, ${color.joint} 0 2.5px, transparent 2.5px 30px), repeating-linear-gradient(90deg, ${color.joint} 0 2.5px, transparent 2.5px 46px)` };
    default:
      return base; // smooth
  }
}

function AddOnGlyph({ id, className }: { id: string; className?: string }) {
  const p = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (id) {
    case "seal":
      return <svg {...p}><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /></svg>;
    case "lighting":
      return <svg {...p}><path d="M9 18h6M10 21h4M12 3a6 6 0 014 10c-.7.7-1 1.3-1 2H9c0-.7-.3-1.3-1-2a6 6 0 014-10z" /></svg>;
    case "drainage":
      return <svg {...p}><path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z" /></svg>;
    default: // removal (truck)
      return <svg {...p}><path d="M3 16V6h11v10M14 9h4l3 3v4h-7M7.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM17.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" /></svg>;
  }
}

export function Configurator() {
  const [build, setBuild] = useState<BuildState>(defaultBuild);
  const [stepIdx, setStepIdx] = useState(0);
  const step = steps[stepIdx];
  const price = priceFor(build);

  const set = (patch: Partial<BuildState>) => setBuild((b) => ({ ...b, ...patch }));
  const toggleAddOn = (id: string) =>
    setBuild((b) => ({
      ...b,
      addOnIds: b.addOnIds.includes(id) ? b.addOnIds.filter((x) => x !== id) : [...b.addOnIds, id],
    }));

  const goToQuote = () => {
    const map: Record<string, string> = {
      driveway: "Concrete Driveway",
      patio: "Custom Patio",
      walkway: "Walkway / Pathway",
      backyard: "Backyard Transformation",
    };
    const sel = document.getElementById("projectType") as HTMLSelectElement | null;
    const msg = document.getElementById("message") as HTMLTextAreaElement | null;
    if (sel) sel.value = map[build.type.id] ?? sel.value;
    if (msg) msg.value = `I built this with your configurator:\n${buildSummary(build)}`;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="build" className="bg-bone py-20 sm:py-28">
      <div className="container-px">
        <div className="mb-10 max-w-2xl">
          <span className="kicker mb-4">Build Your Project</span>
          <h2 className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-charcoal sm:text-5xl">
            Design it yourself.{" "}
            <span className="text-turf">Watch it come to life.</span>
          </h2>
          <p className="mt-4 text-lg text-charcoal/60">
            Pick your project, finish, and color — see it update live and get an
            instant ballpark. No pressure, no sales call required.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          {/* ── Live preview stage ── */}
          <div className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-white p-3 shadow-xl shadow-charcoal/5">
              <div
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl ring-1 ring-inset ring-black/10"
                style={surfaceStyle(build.finish, build.color)}
              >
                {/* poured edge */}
                <div className="pointer-events-none absolute inset-2 rounded-xl ring-2 ring-inset ring-black/10" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-charcoal shadow-sm">
                    {build.finish.name}
                  </span>
                  <span className="rounded-full bg-charcoal/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-bone shadow-sm backdrop-blur">
                    {build.color.name}
                  </span>
                </div>
                <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-charcoal shadow-sm">
                  {build.size.sqft ? `~${build.size.sqft} sq ft` : "Custom size"}
                </span>
              </div>
            </div>

            {/* Price + headline build under the stage */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-charcoal/10 bg-white px-5 py-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-charcoal/45">
                  Estimated range
                </div>
                <div className="font-display text-2xl font-extrabold text-charcoal">
                  {priceLabel(price)}
                </div>
              </div>
              <div className="text-right text-sm text-charcoal/55">
                {build.type.name}
                <br />
                {build.finish.name}
              </div>
            </div>
          </div>

          {/* ── Options panel ── */}
          <div className="rounded-[1.75rem] border border-charcoal/10 bg-white p-5 sm:p-7">
            {/* Step rail */}
            <ol className="mb-7 flex flex-wrap gap-x-1 gap-y-2">
              {steps.map((s, i) => {
                const done = i < stepIdx;
                const active = i === stepIdx;
                return (
                  <li key={s}>
                    <button
                      type="button"
                      onClick={() => setStepIdx(i)}
                      className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                        active
                          ? "bg-turf text-bone"
                          : done
                            ? "text-turf hover:bg-turf/10"
                            : "text-charcoal/40 hover:bg-charcoal/5"
                      }`}
                    >
                      <span className="flex h-4 w-4 items-center justify-center rounded-full border border-current text-[10px]">
                        {done ? <CheckIcon className="h-3 w-3" /> : i + 1}
                      </span>
                      {stepMeta[s].label}
                    </button>
                  </li>
                );
              })}
            </ol>

            {/* Keyed by step so each change remounts + replays the enter
                animation. No exit/`mode="wait"` so a stalled animation can
                never block the next step from showing. */}
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3 className="mb-5 font-display text-2xl font-bold tracking-tight text-charcoal">
                  {stepMeta[step].title}
                </h3>

                {step === "type" && (
                  <div className="grid grid-cols-2 gap-3">
                    {projectTypes.map((t) => {
                      const Icon = typeIcons[t.icon];
                      const on = build.type.id === t.id;
                      return (
                        <OptionCard key={t.id} selected={on} onClick={() => set({ type: t })}>
                          <Icon className={`h-7 w-7 ${on ? "text-turf" : "text-charcoal/70"}`} />
                          <div className="mt-3 font-display text-lg font-bold tracking-tight text-charcoal">{t.name}</div>
                          <div className="text-sm text-charcoal/55">{t.blurb}</div>
                        </OptionCard>
                      );
                    })}
                  </div>
                )}

                {step === "finish" && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      {finishes.map((f) => {
                        const on = build.finish.id === f.id;
                        return (
                          <OptionCard
                            key={f.id}
                            selected={on}
                            onClick={() => set({ finish: f })}
                            className={f.custom ? "col-span-2" : ""}
                          >
                            {f.custom ? (
                              <div className="mb-3 flex h-14 w-full items-center justify-center gap-2 rounded-lg border border-dashed border-charcoal/25 text-sm font-semibold text-charcoal/45">
                                <span className="text-xl leading-none">+</span> Describe your own
                              </div>
                            ) : (
                              <div className="mb-3 h-14 w-full rounded-lg bg-charcoal/5 ring-1 ring-inset ring-black/10" style={surfaceStyle(f, build.color)} />
                            )}
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-charcoal">{f.name}</span>
                              <span className="text-xs font-semibold text-charcoal/45">
                                {f.custom ? "Get quote" : `$${f.perSqft}/sf`}
                              </span>
                            </div>
                            <div className="text-sm text-charcoal/55">{f.blurb}</div>
                          </OptionCard>
                        );
                      })}
                    </div>

                    {build.finish.custom && (
                      <div className="mt-4">
                        <label htmlFor="customNote" className="mb-2 block text-sm font-semibold text-charcoal">
                          Describe the concrete you want
                        </label>
                        <textarea
                          id="customNote"
                          rows={3}
                          value={build.customNote}
                          onChange={(e) => set({ customNote: e.target.value })}
                          placeholder="e.g. polished concrete, micro-topping, a specific color or pattern, or a photo you saw…"
                          className="w-full resize-none rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-turf focus:outline-none focus:ring-2 focus:ring-turf/25"
                        />
                      </div>
                    )}
                  </>
                )}

                {step === "color" && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {colors.map((c) => {
                      const on = build.color.id === c.id;
                      return (
                        <OptionCard key={c.id} selected={on} onClick={() => set({ color: c })}>
                          <div className="mb-3 h-12 w-full rounded-lg ring-1 ring-inset ring-black/10" style={{ backgroundColor: c.hex }} />
                          <div className="font-bold text-charcoal">{c.name}</div>
                        </OptionCard>
                      );
                    })}
                  </div>
                )}

                {step === "size" && (
                  <div className="grid grid-cols-2 gap-3">
                    {sizes.map((s) => {
                      const on = build.size.id === s.id;
                      return (
                        <OptionCard key={s.id} selected={on} onClick={() => set({ size: s })}>
                          <div className="font-display text-lg font-bold tracking-tight text-charcoal">{s.name}</div>
                          <div className="text-sm text-charcoal/55">{s.blurb}</div>
                        </OptionCard>
                      );
                    })}
                  </div>
                )}

                {step === "extras" && (
                  <div className="grid gap-3">
                    {addOns.map((a) => {
                      const on = build.addOnIds.includes(a.id);
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => toggleAddOn(a.id)}
                          className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                            on ? "border-turf bg-turf/5" : "border-charcoal/10 hover:border-charcoal/25"
                          }`}
                        >
                          <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${on ? "bg-turf text-bone" : "bg-charcoal/5 text-charcoal/60"}`}>
                            <AddOnGlyph id={a.id} className="h-5 w-5" />
                          </span>
                          <span className="flex-1">
                            <span className="block font-bold text-charcoal">{a.name}</span>
                            <span className="block text-sm text-charcoal/55">{a.blurb}</span>
                          </span>
                          <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${on ? "border-turf bg-turf text-bone" : "border-charcoal/25 text-transparent"}`}>
                            <CheckIcon className="h-4 w-4" />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {step === "summary" && (
                  <div>
                    <dl className="divide-y divide-charcoal/10 rounded-2xl border border-charcoal/10">
                      {[
                        ["Project", build.type.name],
                        ["Finish", build.finish.name],
                        ...(build.finish.custom && build.customNote.trim()
                          ? [["Details", build.customNote.trim()] as [string, string]]
                          : []),
                        ["Color", build.color.name],
                        ["Size", build.size.blurb],
                        ["Add-ons", build.addOnIds.length ? addOns.filter((a) => build.addOnIds.includes(a.id)).map((a) => a.name).join(", ") : "None"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex items-start justify-between gap-4 px-4 py-3">
                          <dt className="text-sm font-semibold uppercase tracking-wide text-charcoal/45">{k}</dt>
                          <dd className="text-right text-sm font-medium text-charcoal">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-4 flex items-center justify-between rounded-2xl bg-charcoal px-5 py-4 text-bone">
                      <span className="text-sm font-semibold uppercase tracking-widest text-bone/60">Estimated</span>
                      <span className="font-display text-2xl font-extrabold">{priceLabel(price)}</span>
                    </div>
                    <button type="button" onClick={goToQuote} className="btn-primary mt-4 w-full">
                      Get My Exact Quote
                      <ArrowIcon className="h-4 w-4" />
                    </button>
                    <p className="mt-3 text-center text-xs text-charcoal/45">
                      Ballpark only — we confirm the real number after a free on-site measure.
                    </p>
                  </div>
                )}
              </motion.div>

            {/* Nav */}
            {step !== "summary" && (
              <div className="mt-7 flex items-center justify-between border-t border-charcoal/10 pt-5">
                <button
                  type="button"
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                  disabled={stepIdx === 0}
                  className="text-sm font-bold uppercase tracking-wide text-charcoal/50 transition-colors hover:text-charcoal disabled:opacity-30"
                >
                  Back
                </button>
                <button type="button" onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))} className="btn-primary">
                  Continue
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function OptionCard({
  selected,
  onClick,
  children,
  className = "",
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition-all duration-200 ${className} ${
        selected
          ? "border-turf bg-turf/5 ring-1 ring-turf"
          : "border-charcoal/10 hover:-translate-y-0.5 hover:border-charcoal/25 hover:shadow-lg hover:shadow-charcoal/5"
      }`}
    >
      {children}
    </button>
  );
}
