// The home's questions and answers, and their FAQPage JSON-LD. Every number comes from the site's data.
import release from "../data/release.json";
import printers from "../data/printers.json";

const inRelease = printers.printers.filter((p) => p.in_release && p.id !== "generic-machine");
const brands = new Set(inRelease.map((p) => p.brand)).size;
const writes = inRelease.filter((p) => p.exports).length;
const ctb = inRelease.filter((p) => p.formats.some((f: { label: string; writable: boolean }) => f.writable && f.label.startsWith(".ctb"))).length;
const linux = (release as { dev?: { linux?: { version?: string } } }).dev?.linux?.version; // none published since 2026-12-07

export type QA = { q: string; a: string };

export const FAQ: QA[] = [
  {
    q: "Is Breadslicer free?",
    a: "Yes. It is free and open source, under the AGPL-3.0, and it needs no account.",
  },
  {
    q: "Which resin printers does it support?",
    a: `${release.printers} printer profiles from ${brands} brands. For ${writes === inRelease.length ? "every one of them" : `${writes} of them`} it writes the print file the printer reads (.ctb, .goo, .cxdlp, .cws, Prusa .sl1 and .sl1s, and Anycubic files such as .pwmx and .pm7, among others); every printer has its own page under Printers.`,
  },
  {
    q: "Can it write Chitubox .ctb files?",
    a: `Yes: for the ${ctb} printers that read .ctb, Breadslicer writes the .ctb file itself, versions 2 to 5, so the printer needs nothing else.`,
  },
  {
    q: "Does it run on Mac or Linux?",
    a: linux
      ? `It is made for Windows. There is an early Linux build of the development channel (${linux}, an AppImage for x86_64); there is no macOS build.`
      : "It is made for Windows; there is no macOS or Linux build yet.",
  },
  {
    q: "Is it finished?",
    a: `It is an open beta: ${release.version}. It prints, and the team prints with it; check the first print on a printer that has not been tested on real prints yet.`,
  },
];

export function faqPage() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
  };
}
