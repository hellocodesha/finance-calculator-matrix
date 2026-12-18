import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("salary");

export const metadata: Metadata = toolMetadata(tool);

export default function SalaryPage() {
  return <ToolPage tool={tool} />;
}
