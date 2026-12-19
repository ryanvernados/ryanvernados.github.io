import type { Command } from "@/types/terminal";

export const commands: Record<string, Command> = {
  whoami: {
    description: "Display the current user's name.",

    execute: () => {
      return "Ryan Vernados";
    },
  },

  pwd: {
    description: "Display the current working directory.",

    execute: (_, context) => {
      return context.directory.replace(/^~/, "/home/ryan");
    },
  },

  echo: {
    description: "Display a line of text.",

    execute: (args) => {
      return args.join(" ");
    },
  },

  date: {
    description: "Display the current date and time.",

    execute: () => {
      return new Date().toString();
    },
  },

  ls: {
    description: "List files and directories.",

    execute: () => {
      return [
        "about",
        "education",
        "experience",
        "projects",
        "blog",
        "contact",
        "README.md",
      ].join("\n");
    },
  },

  about: {
    description: "Display my introduction.",

    execute: () => {
      return [
        "Ryan Vernados",
        "",
        "Undergraduate at the",
        "National University of Singapore",
        "",
        "Interests:",
        "- Robotics",
        "- Embedded Systems",
        "- Computer Vision",
        "- Software Engineering",
        "- Quantitative Finance",
      ].join("\n");
    },
  },

  history: {
    description: "Display command history.",

    execute: (_, context) => {
      return context.history
        .map((command, index) => {
          return `${index + 1}  ${command}`;
        })
        .join("\n");
    },
  },

  clear: {
    description: "Clear the terminal screen.",

    execute: () => "",
  },

  help: {
    description: "Display available commands.",

    execute: (args) => {
      if (args.length > 0) {
        const name = args[0];

        if (!Object.hasOwn(commands, name)) {
          return `help: unknown command: ${name}`;
        }

        return commands[name].description;
      }

      return Object.entries(commands)
        .map(([name, command]) => {
          return `${name.padEnd(12)}${command.description}`;
        })
        .join("\n");
    },
  },
};