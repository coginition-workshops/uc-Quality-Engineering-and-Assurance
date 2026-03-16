import { createEventStream } from "@/lib/event-stream";

// Server-Sent Events endpoint for streaming Kafka/Event Hub events
// Simulates consuming events from a streaming platform

export async function GET() {
  const stream = createEventStream();

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
