import { Square, Minimize2 } from "lucide-react";

interface TerminalHeaderProps {
    isMaximized: boolean;
    onToggleMaximize: () => void;
    onHelp: () => void;
}

export default function TerminalHeader({
    isMaximized,
    onToggleMaximize,
    onHelp,
}: TerminalHeaderProps) {
    return (
        <div className="flex items-center gap-5 text-primary">

        {/* Help button */}
        <button
            type="button"
            onClick={onHelp}
            className="
            cursor-pointer text-sm underline
            transition-opacity hover:opacity-70
            "
        >
            help
        </button>

        {/* Maximise button */}
        <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={
            isMaximized
                ? "Restore terminal"
                : "Maximise terminal"
            }
            className="
            cursor-pointer
            transition-opacity hover:opacity-70
            "
        >
            {isMaximized ? (
            <Minimize2 size={16} />
            ) : (
            <Square size={13} />
            )}
        </button>

        </div>
    );
    }