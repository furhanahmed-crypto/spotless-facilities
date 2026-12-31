import { DocumentRows } from "@/components/process/DocumentRows";
import { PaperSheet } from "@/components/shared/PaperSheet";
import type { WorkDocument } from "@/constants/workDocuments";
import styles from "./Process.module.css";

// An example of the paper a step produces. The key lays a fresh sheet for each step.
export function StepDocument({ document }: { document: WorkDocument }) {
  return (
    <PaperSheet key={document.title} className={`min-h-[25rem] p-6 sm:p-9 lg:min-h-[29rem] ${styles.sheet}`}>
      <div className="mb-5 flex items-baseline justify-between gap-4 pr-8">
        <p className="text-2xl font-medium text-primary">{document.title}</p>
        <p className="text-sm text-muted-foreground">Example</p>
      </div>
      <DocumentRows {...document} />
    </PaperSheet>
  );
}
