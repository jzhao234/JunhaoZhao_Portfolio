import type { Metadata } from "next";

// Built from resume/resume.tex by the Resume PDF workflow; the same file is shown here and downloaded.
const RESUME_PDF = "/files/Junhao_Zhao_Resume.pdf";
const DOWNLOAD_NAME = "ZhaoJunhaoResume.pdf";

const ghostButton =
  "inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-line text-[14px] font-medium text-content hover:border-accent hover:text-accent transition-colors cursor-pointer";

export const metadata: Metadata = {
  title: "Resume",
  description: "Junhao Zhao's resume: read it here or download the PDF.",
};

export default function ResumePage() {
  return (
    // w-full: <main> is a flex column, where mx-auto alone would shrink this to its content.
    <div className="w-full max-w-5xl mx-auto px-6 py-8">
      {/* Page header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h1 className="font-display text-3xl font-bold tracking-tight text-content">
            Resume
          </h1>
          <div className="flex flex-wrap gap-3">
            <a href={RESUME_PDF} download={DOWNLOAD_NAME} className={ghostButton}>
              Download PDF
            </a>
            <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className={ghostButton}>
              Open in new tab
            </a>
          </div>
        </div>
        <div className="signal-rule mt-4" aria-hidden="true" />
      </div>

      {/* The browser's own PDF viewer. Browsers without one (Chrome on Android) show the fallback. */}
      <object
        data={`${RESUME_PDF}#view=FitH&navpanes=0`}
        type="application/pdf"
        aria-label="Junhao Zhao's resume (PDF)"
        className="block w-full max-w-3xl mx-auto aspect-[8.5/11.6] rounded-lg border border-line bg-surface"
      >
        <div className="h-full flex flex-col items-center justify-center gap-4 p-6 text-center">
          <p className="max-w-xs text-[15px] text-muted leading-relaxed">
            This browser can&apos;t show the PDF on the page.
          </p>
          <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer" className={ghostButton}>
            Open the PDF
          </a>
        </div>
      </object>
    </div>
  );
}
