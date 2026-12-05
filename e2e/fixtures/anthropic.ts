/**
 * A canned Anthropic Messages streaming response, served by Playwright's request interception
 * so tests never call a real provider. Synthetic text in the format the prompt asks for.
 */

export const MOCK_EXPLANATION = `## What the ranking shows
- The **opioid** pattern leads on miosis, bradypnea and coma [opioid.pupils] [opioid.rr] [chemmOpioid].
- Sedative-hypnotic is possible but lacks nystagmus or ataxia [sedative-hypnotic.nyst].

## What would discriminate
- Response to the reference-card intervention and a repeat respiratory rate.
- An ECG for QRS width [sodium-channel.qrs].

## Caveats
- If unsure, consult your poison center.`;

function event(type: string, data: Record<string, unknown>): string {
  return `event: ${type}\ndata: ${JSON.stringify({ type, ...data })}\n\n`;
}

/** Builds the SSE body the Anthropic SDK expects for a streamed text reply. */
export function anthropicSse(text: string, chunkSize = 24): string {
  const parts: string[] = [
    event("message_start", {
      message: {
        id: "msg_mock",
        type: "message",
        role: "assistant",
        model: "claude-opus-5-5",
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: 900, output_tokens: 1 },
      },
    }),
    event("content_block_start", { index: 0, content_block: { type: "text", text: "" } }),
  ];
  for (let i = 0; i < text.length; i += chunkSize) {
    parts.push(
      event("content_block_delta", {
        index: 0,
        delta: { type: "text_delta", text: text.slice(i, i + chunkSize) },
      }),
    );
  }
  parts.push(
    event("content_block_stop", { index: 0 }),
    event("message_delta", {
      delta: { stop_reason: "end_turn", stop_sequence: null },
      usage: { output_tokens: 420 },
    }),
    event("message_stop", {}),
  );
  return parts.join("");
}
