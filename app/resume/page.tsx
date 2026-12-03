import type { Metadata } from "next";
import { ResumeContent } from "./resume-content";

export const metadata: Metadata = { title: "Resume" };

export default function Resume() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return <ResumeContent resumeUrl={basePath + "/Ruiqian_Zhang_Resume.pdf"} previewUrl={basePath + "/resume-preview.webp"} />;
}
