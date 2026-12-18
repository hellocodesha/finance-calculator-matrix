import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("loan-compare");

export const metadata: Metadata = toolMetadata(tool);

export default function LoanComparePage() {
  return <ToolPage tool={tool} />;
}
