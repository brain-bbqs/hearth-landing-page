import uploadLogo from "./assets/bbqs-uploader-logo.svg";
import clipExtractorLogo from "./assets/clip-extractor-logo.svg";
import emberRaveVisualizerLogo from "./assets/ember-rave-visualizer-logo.png";
import encodingHelperLogo from "./assets/encoding-helper-logo.svg";

export type AppCategory = "bbqs" | "community";

export interface AppInfo {
  id: string;
  name: string;
  description: string;
  url: string;
  logo: string;
  category: AppCategory;
  status: "live" | "coming-soon";
  note?: string;
}

export const apps: AppInfo[] = [
  {
    id: "upload",
    name: "Upload",
    description: "Upload data files for the HEARTH data ecosystem",
    url: "https://upload.brain-bbqs.org",
    logo: uploadLogo,
    category: "bbqs",
    status: "live",
    note: "BBQS members only",
  },
  {
    id: "clip-extractor",
    name: "Clip Extractor",
    description: "Trim and describe a portion of a video",
    url: "https://clip-extractor.brain-bbqs.org",
    logo: clipExtractorLogo,
    category: "bbqs",
    status: "live",
  },
  {
    id: "encoding-helper",
    name: "Encoding Helper",
    description: "Inspect and tune video encodings",
    url: "https://encoding-helper.brain-bbqs.org",
    logo: encodingHelperLogo,
    category: "bbqs",
    status: "live",
  },
  {
    id: "ember-rave-visualizer",
    name: "EMBER RAVE Visualizer",
    description:
      "Visualize intracranial electrode coordinates on an interactive MNI152 template brain",
    url: "https://rave-visualizer.brain-bbqs.org",
    logo: emberRaveVisualizerLogo,
    category: "community",
    status: "live",
  },
];
