"use client";

import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PdfExportButton() {
  return (
    <Button variant="secondary" onClick={() => window.print()}>
      <FileDown size={18} />
      Gerar PDF
    </Button>
  );
}
