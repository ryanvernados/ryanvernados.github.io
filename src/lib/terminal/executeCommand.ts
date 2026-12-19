import { commands } from "./commands";
import { parseCommand } from "./parseCommand";

import type { CommandContext } from "@/types/terminal";

export function executeCommand(
  input: string,
  context: CommandContext
): string {
  const { name, args } = parseCommand(input);

  if (!name) {
    return "";
  }

  if (!Object.hasOwn(commands, name)) {
    return `bash: ${name}: command not found`;
  }

  const command = commands[name];

  return command.execute(args, context);
}