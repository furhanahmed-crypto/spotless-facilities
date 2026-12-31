"use client";

import { useState } from "react";
import { ContractDiagram } from "@/components/home/contract/ContractDiagram";

const OPTIONS = [
  { label: "Separate suppliers", isOne: false, text: "Ten contracts to manage and ten people to chase." },
  { label: "With Spotless", isOne: true, text: "One contract, one team and one company to answer for it." },
];

export function ContractComparison() {
  const [isOneContract, setIsOneContract] = useState(true);

  return (
    <div>
      <ContractDiagram isOneContract={isOneContract} />
      <div className="mt-8 flex flex-col items-center gap-4">
        <div role="group" aria-label="Compare" className="flex rounded-full border bg-card p-1">
          {OPTIONS.map((option) => (
            <button
              key={option.label}
              type="button"
              aria-pressed={option.isOne === isOneContract}
              onClick={() => setIsOneContract(option.isOne)}
              className={`min-h-11 cursor-pointer rounded-full px-4 text-sm font-medium transition-colors sm:px-6 sm:text-base ${option.isOne === isOneContract ? "bg-primary text-white" : "text-muted-foreground hover:text-primary"}`}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-center text-muted-foreground">
          {OPTIONS.find((option) => option.isOne === isOneContract)?.text}
        </p>
      </div>
    </div>
  );
}
