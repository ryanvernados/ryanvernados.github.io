import type { TerminalEntry } from "@/types/terminal";
import TerminalPrompt from "./TerminalPrompt";

interface TerminalHistoryProps {
  history: TerminalEntry[];
}

export default function TerminalHistory({
  history,
}: TerminalHistoryProps) {
  return (
    <div aria-live="polite">
      {history.map((entry) => (
        <div key={entry.id} className="mb-2">

          {/* Previous command */}
          <div className="flex flex-wrap gap-x-2">
            <TerminalPrompt
              directory={entry.directory}
            />

            <span className="whitespace-pre-wrap break-all">
              {entry.command}
            </span>
          </div>

          {/* Command output */}
          {entry.output && (
            <pre className="whitespace-pre-wrap break-words font-mono">
              {entry.output}
            </pre>
          )}

        </div>
      ))}
    </div>
  );
}