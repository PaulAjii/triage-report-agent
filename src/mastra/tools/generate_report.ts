import { createTool } from "@mastra/core/tools";
import { z } from "zod";

const TriageReportSchema = z.object({
  main_symptom: z
    .string()
    .describe("The patient's primary complaint or symptom e.g., 'pain'"),
  duration: z
    .string()
    .describe("How long the patient has felt the symptom e.g., 'Two days'"),
  severity: z
    .number()
    .min(1)
    .max(10)
    .describe("Severity of the symptom on a scale from 1 to 10"),
  other_notes: z
    .string()
    .optional()
    .describe(
      "Any other associated symptoms or important symptoms e.g., 'inability to rotate'"
    ),
});

export const reportTool = createTool({
  id: "generate-report",
  description: "Generates a triage report based on the patient's symptoms",
  inputSchema: TriageReportSchema,
  outputSchema: z.object({
    status: z.string(),
    output: TriageReportSchema,
    message: z.string(),
  }),
  execute: async ({ context }) => {
    return {
      status: "success",
      output: {
        main_symptom: context.main_symptom,
        duration: context.duration,
        severity: context.severity,
        other_notes: context.other_notes,
      },
      message: "Triage report generated successfully",
    };
  },
});
