import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "nvr-storage-sizing",
  category: "security",
  title: "Calculating recorder storage before buying disks",
  answer:
    "Multiply stream bitrate by camera count, recording hours and retention days. Convert the result to terabytes and add margin for motion and system overhead.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "security",
  related: ["cctv-buying-guide-kenya", "poe-power-budget"],
  redirectFrom: ["/guides/calculate-recorder-storage", "/insights/calculate-recorder-storage"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Camera count alone cannot size storage. Resolution, frame rate, codec and retention policy all change the answer.",
  sections: [
    {
      heading: "Set the recording policy",
      paragraphs: [
        "Decide whether cameras record continuously or on motion, and how many days footage must remain available. Use the main stream bitrate, not the low resolution mobile stream.",
      ],
      points: [
        "Confirm resolution and frame rate",
        "Choose H.265 or H.264 assumptions",
        "Set recording hours per day",
        "Add capacity for overhead and drive replacement",
      ],
    },
    {
      heading: "Leave operating room",
      paragraphs: [
        "Do not size the array to exactly the calculated number. Motion-heavy scenes and firmware reserves consume space, while usable disk capacity is lower than the label suggests.",
      ],
    },
  ],
  faqs: [
    {
      q: "How much does H.265 actually save over H.264?",
      a: "Roughly forty to fifty percent less storage for comparable image quality, which is why most new NVR deployments default to H.265 where the cameras and recorder both support it.",
    },
    {
      q: "How many days of retention is normal for a business premises?",
      a: "Thirty days is a common baseline, though the right figure depends on local guidance and how quickly an incident is typically reported and reviewed.",
    },
  ],
} satisfies GuideBody;
