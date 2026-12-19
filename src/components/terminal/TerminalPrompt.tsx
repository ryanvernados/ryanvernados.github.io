interface TerminalPromptProps {
    directory?: string;
}

export default function TerminalPrompt({
    directory = "~",
}: TerminalPromptProps) {
    return (
        <span className="shrink-0 whitespace-nowrap">
            <span className="font-semibold text-primary">
                guest@ryanvernados
            </span>
            <span>:</span>
            <span className="text-secondary">
                {directory}
            </span>
            <span>$</span>
        </span>
    );
}