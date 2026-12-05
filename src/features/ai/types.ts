import type { ErrorInfo } from "@/lib/ai/errors";

export type RunStatus = "idle" | "connecting" | "streaming" | "done" | "error";

export interface AiRun {
  status: RunStatus;
  text: string;
  error: ErrorInfo | null;
}

export const IDLE_RUN: AiRun = { status: "idle", text: "", error: null };
