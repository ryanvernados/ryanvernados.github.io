export interface TerminalEntry {
    id: number;
    command: string;
    output: string;
    directory: string;
}

export interface ParsedCommand {
    name: string;
    args: string[];
}

export interface CommandContext {
    directory: string;
    history: string[];
}

export interface Command {
    description: string;
    execute: (
        args: string[],
        context: CommandContext
    ) => string;
}