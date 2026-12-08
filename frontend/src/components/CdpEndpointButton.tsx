import { useState } from "react";
import { Code2, X } from "lucide-react";

interface CdpEndpointButtonProps {
  cdpUrl: string | null;
}

export function CdpEndpointButton({ cdpUrl }: CdpEndpointButtonProps) {
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);

  if (!cdpUrl) return null;

  const endpoint = `${window.location.protocol}//${window.location.host}${cdpUrl}`;

  const copyEndpoint = () => {
    setShowModal(true);
    navigator.clipboard?.writeText(endpoint).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch((error) => console.warn("[cdp] copy failed:", error));
  };

  return (
    <>
      <button
        onClick={copyEndpoint}
        className={`p-1 ${copied ? "text-emerald-400" : "text-gray-500 hover:text-gray-300"}`}
        title={copied ? "Copied!" : "Copy CDP endpoint URL"}
      >
        <Code2 className="h-3.5 w-3.5" />
      </button>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setShowModal(false)}
        >
          <div
            className="w-full max-w-md rounded-lg border border-border bg-surface-1 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <h2 className="text-sm font-semibold">CDP endpoint URL</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-300"
                title="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-4">
              <input
                readOnly
                value={endpoint}
                autoFocus
                onFocus={(e) => e.currentTarget.select()}
                className="input w-full font-mono text-xs"
              />
              <p className="mt-2 text-xs text-gray-400">
                Select and copy this URL to connect via CDP.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
