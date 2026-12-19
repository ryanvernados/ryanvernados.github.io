import type { ParsedCommand } from "@/types/terminal";

export function parseCommand(input: string): ParsedCommand {
    const tokens = input.trim().split(/\s+/);

    const [name, ...args] = tokens;

    return {
        name,
        args,
    };
}