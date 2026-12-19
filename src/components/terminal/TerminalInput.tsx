"use client";

import { useState } from "react";
import type { FormEvent, RefObject } from "react";

import TerminalPrompt from "./TerminalPrompt";

interface TerminalInputProps {
  directory: string;
  onCommand: (command: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
}

export default function TerminalInput({
  directory,
  onCommand,
  inputRef,
}: TerminalInputProps) {
  const [input, setInput] = useState("");

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    onCommand(input);

    setInput("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-center gap-x-2"
    >
      <TerminalPrompt directory={directory} />

      <input
        ref={inputRef}
        type="text"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        className="
          min-w-24 flex-1
          bg-transparent
          font-mono text-foreground
          caret-primary outline-none
        "
        aria-label="Terminal command"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />
    </form>
  );
}