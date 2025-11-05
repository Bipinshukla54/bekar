import React from "react";

export default function FormExportModal() {
  // Example error JSON as a JS object
  const errorResponse = {
    code: "rate-limited",
    message: "You have hit the rate limit. Please upgrade to keep chatting.",
    providerLimitHit: false,
    isRetryable: true
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-lg font-bold">Form Export Modal</h2>
      <pre className="p-2 mt-2 text-sm bg-gray-100 rounded">
        {JSON.stringify(errorResponse, null, 2)}
      </pre>
    </div>
  );
}
