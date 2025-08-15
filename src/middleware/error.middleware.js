import * as Sentry from "@sentry/node";

export const errorHandler = (err, req, res, next) => {
  // Log error details
  console.error("Error details:", {
    message: err.message,
    stack: err.stack,
    type: err.type,
  });

  // Send error to Sentry
  Sentry.captureException(err);

  // Handle specific error types
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid request data format",
    });
  }

  // Generic error response
  res.status(500).json({
    error: "An error occurred on the server, please double-check your request!",
  });
};
