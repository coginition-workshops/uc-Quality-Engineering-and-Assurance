// Simulated event-driven streaming layer (Kafka / Azure Event Hubs simulation)
// Uses Server-Sent Events (SSE) to push real-time events to the UI

import { StreamEvent } from "@/types";
import { v4 as uuidv4 } from "uuid";
import { mockSubmissions } from "./mock-data";

const EVENT_TYPES: StreamEvent["type"][] = [
  "submission_created",
  "status_changed",
  "risk_assessed",
  "document_uploaded",
  "compliance_updated",
  "fraud_alert",
  "pricing_updated",
  "notification",
];

const SOURCES = ["kafka-broker-1", "kafka-broker-2", "eventhub-ns-1", "eventhub-ns-2", "internal-api"];

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomEvent(): StreamEvent {
  const eventType = randomChoice(EVENT_TYPES);
  const submission = randomChoice(mockSubmissions);

  const payloads: Record<string, () => Record<string, unknown>> = {
    submission_created: () => ({
      submissionId: `SUB-2024-${String(Math.floor(Math.random() * 900) + 100).padStart(3, "0")}`,
      applicantName: `New Applicant ${Math.floor(Math.random() * 1000)}`,
      policyType: randomChoice(["commercial_property", "general_liability", "professional_liability", "workers_comp", "cyber"]),
      coverageAmount: Math.floor(Math.random() * 10000000) + 500000,
    }),
    status_changed: () => ({
      submissionId: submission.id,
      previousStatus: submission.status,
      newStatus: randomChoice(["in_review", "risk_assessed", "documents_pending", "compliance_check", "approved", "declined"]),
      changedBy: "system",
    }),
    risk_assessed: () => ({
      submissionId: submission.id,
      riskScore: Math.floor(Math.random() * 100),
      recommendation: randomChoice(["approve", "decline", "refer", "request_more_info"]),
      factors: Math.floor(Math.random() * 5) + 1,
    }),
    document_uploaded: () => ({
      submissionId: submission.id,
      documentName: randomChoice(["Application.pdf", "Financial_Statement.pdf", "Inspection_Report.pdf", "Loss_Run.pdf"]),
      documentType: randomChoice(["application", "financial_statement", "inspection_report", "loss_run"]),
      size: Math.floor(Math.random() * 5000000),
    }),
    compliance_updated: () => ({
      submissionId: submission.id,
      status: randomChoice(["passed", "failed", "review_required"]),
      checksCompleted: Math.floor(Math.random() * 10) + 1,
      checksFailed: Math.floor(Math.random() * 3),
    }),
    fraud_alert: () => ({
      submissionId: submission.id,
      riskLevel: randomChoice(["low", "medium", "high"]),
      score: Math.floor(Math.random() * 100),
      indicators: Math.floor(Math.random() * 5) + 1,
    }),
    pricing_updated: () => ({
      submissionId: submission.id,
      basePremium: submission.premium,
      adjustedPremium: Math.floor(submission.premium * (0.8 + Math.random() * 0.4)),
      adjustments: Math.floor(Math.random() * 5) + 1,
    }),
    notification: () => ({
      title: randomChoice(["New submission received", "Risk assessment complete", "Document verification needed", "Compliance check update"]),
      message: `Update for ${submission.applicantName}`,
      priority: randomChoice(["low", "medium", "high"]),
    }),
  };

  return {
    id: uuidv4(),
    type: eventType,
    payload: payloads[eventType](),
    timestamp: new Date().toISOString(),
    source: randomChoice(SOURCES),
  };
}

export function createEventStream(): ReadableStream {
  let intervalId: ReturnType<typeof setInterval>;

  return new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();

      // Send initial connection event
      const connectEvent: StreamEvent = {
        id: uuidv4(),
        type: "notification",
        payload: { title: "Connected", message: "Event stream connected to Kafka/Event Hub brokers" },
        timestamp: new Date().toISOString(),
        source: "stream-manager",
      };
      controller.enqueue(encoder.encode(`data: ${JSON.stringify(connectEvent)}\n\n`));

      // Generate events at random intervals (2-8 seconds)
      const scheduleNext = () => {
        const delay = 2000 + Math.random() * 6000;
        intervalId = setTimeout(() => {
          try {
            const event = generateRandomEvent();
            controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
            scheduleNext();
          } catch {
            // Stream closed
          }
        }, delay);
      };

      scheduleNext();
    },
    cancel() {
      if (intervalId) clearTimeout(intervalId);
    },
  });
}

export { generateRandomEvent };
