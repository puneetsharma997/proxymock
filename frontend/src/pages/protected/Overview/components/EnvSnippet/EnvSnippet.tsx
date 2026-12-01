import { memo, useState } from "react";
import "./env-snippet.scss";
import { copyToClipboard } from "../../../../../utils/copyClipboard";
import { Check, Copy } from "lucide-react";

interface EnvSnippetProps {
  proxyUrl: string;
}

// Env Snippet component
const EnvSnippet = memo(({ proxyUrl }: EnvSnippetProps) => {

  const [copied, setCopied] = useState(false);

  // handle copy to clipboard
  const handleCopyClick = async (e: React.MouseEvent) => {
    await copyToClipboard(proxyUrl, e);

    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="env-snippet-box">
      {/* mac-style window controls and filename header */}
      <div className="snippet-header">
        <div className="window-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <span className="file-name">.env.local</span>
      </div>

      {/* code snippet area */}
      <div className="snippet-body">
        <p className="comment-text">
          # Add this to your frontend .env file
        </p>

        <div className="code-row">
          <code className="code-text">
            VITE_API_URL = "{proxyUrl}"
          </code>
          <button
            className="copy-btn"
            onClick={handleCopyClick}
            title="Copy to clipboard"
          >
            {copied ? <Check size={16} className="text-green" /> : <Copy size={16} />}
            <span className="btn-text">{copied ? 'Copied!' : 'Copy'}</span>
          </button>
        </div>
      </div>

    </div>
  );
})

export default EnvSnippet;
