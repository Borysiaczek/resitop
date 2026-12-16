"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  value: string;
  label?: string;
  ariaLabel?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = "Kopiuj",
  ariaLabel,
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={ariaLabel || `Skopiuj: ${value}`}
      className={`inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
        copied
          ? "border-[#1B5E3A] bg-[#1B5E3A] text-white dark:border-[#38A169] dark:bg-[#38A169]"
          : "border-[#E2E0DA] dark:border-[#262C34] bg-[#F6F5F2] dark:bg-[#151A20] text-[#141619] dark:text-[#F5F5F3] hover:border-[#123C69] hover:bg-[#123C69] hover:text-white dark:hover:border-[#4A90D9] dark:hover:bg-[#4A90D9] dark:hover:text-[#0E1114]"
      } ${className}`}
    >
      {copied ? <Check className="w-3 h-3 shrink-0" /> : <Copy className="w-3 h-3 shrink-0" />}
      <span>{copied ? "Skopiowano" : label}</span>
    </button>
  );
}
