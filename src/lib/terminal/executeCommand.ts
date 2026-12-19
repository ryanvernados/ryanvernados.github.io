export function executeCommand(command: string): string {
  const trimmedCommand = command.trim();

  switch (trimmedCommand) {
    case "help":
      return [
        "Available commands:",
        "",
        "help       Show available commands",
        "whoami     Display my name",
        "ls         List available files",
        "pwd        Print working directory",
        "about      Display my introduction",
        "date       Display the current date",
        "clear      Clear the terminal",
      ].join("\n");

    case "whoami":
      return "Ryan Vernados";

    case "ls":
      return [
        "about",
        "education",
        "experience",
        "projects",
        "blog",
        "contact",
        "README.md",
      ].join("\n");

    case "pwd":
      return "/home/ryan";

    case "about":
      return [
        "Ryan Vernados",
        "Undergraduate at the National University of Singapore",
        "",
        "Interests:",
        "- Robotics",
        "- Embedded Systems",
        "- Computer Vision",
        "- Software Engineering",
        "- Quantitative Finance",
      ].join("\n");

    case "date":
      return new Date().toString();

    case "":
      return "";

    default:
      return `bash: ${trimmedCommand}: command not found`;
  }
}