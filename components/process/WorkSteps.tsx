"use client";

import { useState } from "react";
import { StepDocument } from "@/components/process/StepDocument";
import { WORK_STEPS } from "@/constants/company";
import { WORK_DOCUMENTS } from "@/constants/workDocuments";

// Six steps and the paper each one produces: beside the list on large screens,
// under the open step on small ones.
export function WorkSteps() {
  const [current, setCurrent] = useState(0);

  return (
    <div className="grid gap-20 lg:grid-cols-[1fr_1.05fr]">
      <ol className="relative">
        <li aria-hidden className="absolute top-8 bottom-8 left-[0.6875rem] w-0.5 bg-border">
          <span
            className="block h-full origin-top bg-primary transition-transform duration-500 motion-reduce:transition-none"
            style={{ transform: `scaleY(${current / (WORK_STEPS.length - 1)})` }}
          />
        </li>
        {WORK_STEPS.map((step, index) => (
          <li key={step.title}>
            <button
              type="button"
              aria-expanded={index === current}
              onClick={() => setCurrent(index)}
              className="group relative flex w-full cursor-pointer gap-6 rounded-lg py-3.5 text-left"
            >
              <span
                aria-hidden
                className={`mt-1 size-6 shrink-0 rounded-full border-2 transition-colors duration-500 ${index <= current ? "border-primary bg-primary" : "border-input bg-background group-hover:border-primary"} ${index === current ? "ring-4 ring-accent" : ""}`}
              />
              <span>
                <span
                  className={`block text-2xl font-medium transition-colors ${index === current ? "text-primary" : "group-hover:text-primary"}`}
                >
                  {step.title}
                </span>
                <span className="mt-1 block leading-relaxed text-muted-foreground">{step.text}</span>
              </span>
            </button>
            {index === current && (
              <div className="py-6 pl-12 lg:hidden">
                <StepDocument document={WORK_DOCUMENTS[index]} />
              </div>
            )}
          </li>
        ))}
      </ol>
      <div className="hidden self-center lg:block">
        <StepDocument document={WORK_DOCUMENTS[current]} />
      </div>
    </div>
  );
}
