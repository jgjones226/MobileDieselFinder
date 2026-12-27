"use client";

import { useMemo, useState } from "react";

const ENGINES = ["Cummins", "Detroit", "Paccar", "Volvo", "CAT", "Other"];

export function TriageChecklist() {
  const [unit, setUnit] = useState("");
  const [engine, setEngine] = useState("Cummins");
  const [engineModel, setEngineModel] = useState("");
  const [fault, setFault] = useState("");
  const [location, setLocation] = useState("");
  const [drivable, setDrivable] = useState("derated");
  const [copied, setCopied] = useState(false);

  const packet = useMemo(() => {
    return [
      "BREAKDOWN INFO",
      `Unit / truck #: ${unit || "—"}`,
      `Engine: ${engine}${engineModel ? ` ${engineModel}` : ""}`,
      `Fault code SPN/FMI: ${fault || "—"}`,
      `Exact location / mile marker / exit: ${location || "—"}`,
      `Status: ${drivable}`,
    ].join("\n");
  }, [unit, engine, engineModel, fault, location, drivable]);

  async function copyPacket() {
    try {
      await navigator.clipboard.writeText(packet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section className="rounded-xl border border-cobalt/40 bg-slate p-4 sm:p-6">
      <h2 className="text-2xl font-black text-white">Quick breakdown triage checklist</h2>
      <p className="mt-2 text-sm leading-6 text-slate-300">
        Fill this before you call. A tech can roll faster with unit number, engine,
        fault code, and exact mile marker.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block text-sm font-bold text-slate-200">
          Unit / truck #
          <input
            value={unit}
            onChange={(event) => setUnit(event.target.value)}
            className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-base text-white"
          />
        </label>
        <label className="block text-sm font-bold text-slate-200">
          Engine make
          <select
            value={engine}
            onChange={(event) => setEngine(event.target.value)}
            className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-base text-white"
          >
            {ENGINES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-bold text-slate-200">
          Engine model
          <input
            value={engineModel}
            onChange={(event) => setEngineModel(event.target.value)}
            placeholder="X15, DD15, MX-13…"
            className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-base text-white"
          />
        </label>
        <label className="block text-sm font-bold text-slate-200">
          Active fault code SPN/FMI
          <input
            value={fault}
            onChange={(event) => setFault(event.target.value)}
            placeholder="SPN 3251 FMI 0"
            className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-base text-white"
          />
        </label>
        <label className="block text-sm font-bold text-slate-200 sm:col-span-2">
          Exact mile marker / exit
          <input
            value={location}
            onChange={(event) => setLocation(event.target.value)}
            placeholder="I-70 EB MM 128, exit 127"
            className="mt-1 min-h-12 w-full rounded-lg border border-slate-500 bg-charcoal px-3 text-base text-white"
          />
        </label>
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold text-slate-200">Drivable vs derated</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {[
            ["drivable", "Still drivable"],
            ["derated", "Derated / limp"],
            ["down", "Down / not rolling"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex min-h-12 items-center gap-2 rounded-lg border border-slate-500 bg-charcoal px-3"
            >
              <input
                type="radio"
                name="drivable"
                checked={drivable === value}
                onChange={() => setDrivable(value)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <pre className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-charcoal p-3 text-sm text-amber">{packet}</pre>
      <button
        type="button"
        onClick={copyPacket}
        className="mt-3 min-h-14 w-full rounded-lg bg-cobalt px-4 text-lg font-black text-white sm:w-auto"
      >
        {copied ? "Copied for tech" : "Copy Breakdown Info for Tech"}
      </button>
    </section>
  );
}
