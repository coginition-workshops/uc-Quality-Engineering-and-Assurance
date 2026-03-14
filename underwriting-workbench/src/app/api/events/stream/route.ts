import { generateStreamEvent } from '@/lib/mock-data';

// GET /api/events/stream - Server-Sent Events stream (Kafka/Event Hubs simulation)
export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const interval = setInterval(() => {
        try {
          const event = generateStreamEvent();
          const data = `data: ${JSON.stringify(event)}\n\n`;
          controller.enqueue(encoder.encode(data));
        } catch {
          clearInterval(interval);
          controller.close();
        }
      }, 2000 + Math.random() * 3000); // Random interval 2-5 seconds

      // Clean up after 5 minutes to prevent memory leaks
      setTimeout(() => {
        clearInterval(interval);
        try {
          controller.close();
        } catch {
          // Stream already closed
        }
      }, 5 * 60 * 1000);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
