import { NextRequest } from "next/server";
import { simulateDelay, jsonResponse, errorResponse, generateId } from "@/lib/api-helpers";
import { Notification } from "@/types";
import { mockNotifications } from "@/lib/mock-data";

// API 10: Notification Service (Synchronous/Asynchronous)
// Manages notifications for underwriters and assistants

export async function GET() {
  await simulateDelay(200, 500);
  return jsonResponse({ notifications: mockNotifications, total: mockNotifications.length, unread: mockNotifications.filter((n) => !n.read).length });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, title, message, submissionId } = body;

    if (!title || !message) {
      return errorResponse("title and message are required", 400);
    }

    await simulateDelay(100, 300);

    const notification: Notification = {
      id: generateId("notif"),
      type: type || "info",
      title,
      message,
      read: false,
      createdAt: new Date().toISOString(),
      submissionId,
    };

    return jsonResponse(notification, 201);
  } catch {
    return errorResponse("Notification service error");
  }
}
