import { Router, type IRouter } from "express";

const router: IRouter = Router();

/**
 * POST /api/notify
 *
 * Simulates sending a notification to another internal tool
 * (e.g. Slack, Microsoft Teams, or an in-house alerting service).
 *
 * Expected body: { itemId: number, message: string }
 *
 * TODO (Create and maintain API integrations):
 *   Replace this stub with a real integration. Suggested next steps:
 *     1. Read the destination URL + auth token from environment variables.
 *     2. Use fetch() to POST the payload to the external service.
 *     3. Handle non-2xx responses, timeouts, and retries with backoff.
 *     4. Persist a record of every notification attempt for auditing.
 *
 * TODO (Improve internal software / API error handling):
 *   The current error handling is intentionally basic:
 *     - It does not validate the request body shape (use Zod).
 *     - It does not return structured error codes.
 *     - It silently accepts missing fields.
 *   Tighten this up so the frontend can react to specific failures.
 */
router.post("/notify", (req, res) => {
  const { itemId, message } = req.body ?? {};

  // Basic (incomplete) validation — improve me!
  if (!itemId) {
    res.status(400).json({ error: "itemId is required" });
    return;
  }

  // Simulated external call. In production this would be an HTTP request
  // to another internal tool — and we would need to handle its failures.
  req.log.info({ itemId, message }, "Simulated notification dispatched");

  res.json({
    success: true,
    deliveredTo: "internal-tool-simulator",
    itemId,
    message: message ?? "(no message provided)",
    sentAt: new Date().toISOString(),
  });
});

export default router;
