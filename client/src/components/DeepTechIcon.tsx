import type { DeepTechSlug } from "@/data/deepTech";

// Line icons for the six Deep Tech services (24×24, currentColor), used by the
// navbar, homepage service cards and the /deep-tech hub.

const paths: Record<DeepTechSlug, React.ReactNode> = {
  "computer-vision-visual-intelligence": (
    <>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M3 3h3M3 3v3M21 3h-3M21 3v3M3 21h3M3 21v-3M21 21h-3M21 21v-3" />
    </>
  ),
  "digital-twins-simulation-engineering": (
    <>
      <path d="m12 2 8 4.5v9L12 20l-8-4.5v-9Z" />
      <path d="M12 11v9M12 11l8-4.5M12 11 4 6.5" />
      <path d="M8 22h8" strokeDasharray="2 2" />
    </>
  ),
  "advanced-nlp-multimodal-ai": (
    <>
      <path d="M4 5h9M4 9h6" />
      <path d="M3 15v2M6 13v6M9 14v4M12 12v8" />
      <rect x="15" y="4" width="6" height="6" rx="1" />
      <path d="m15 17 3-3 3 3M18 14v7" />
    </>
  ),
  "scientific-ai-computational-engineering": (
    <>
      <path d="M2 16c3-6 6-9 10-9s7 3 10 9" />
      <path d="M2 20c3-4 6-6 10-6s7 2 10 6" />
      <path d="M7 4h2M8 3v2M15 3l2 2M17 3l-2 2" />
    </>
  ),
  "iot-edge-ai-intelligent-sensor-systems": (
    <>
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <path d="M10 8V5M14 8V5M10 19v-3M14 19v-3M8 10H5M8 14H5M19 10h-3M19 14h-3" />
      <circle cx="3" cy="3" r="1.5" />
      <circle cx="21" cy="21" r="1.5" />
      <path d="M4.2 4.2 6 6M18 18l1.8 1.8" />
    </>
  ),
  "intelligent-robotics-autonomous-systems": (
    <>
      <rect x="5" y="9" width="14" height="10" rx="2" />
      <path d="M12 9V5M9 3h6" />
      <circle cx="9.5" cy="14" r="1.2" />
      <circle cx="14.5" cy="14" r="1.2" />
      <path d="M2 13v3M22 13v3M8 22h2M14 22h2" />
    </>
  ),
};

export default function DeepTechIcon({ slug, className = "w-5 h-5" }: { slug: DeepTechSlug; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[slug]}
    </svg>
  );
}
