import type { Metadata } from "next";
import { ToolPage } from "@/components/ToolPage";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("prepayment");

export const metadata: Metadata = toolMetadata(tool);

export default function PrepaymentPage() {
  return <ToolPage tool={tool} />;
}
