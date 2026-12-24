"use client";

import { useRef, useState } from "react";

import type {
    FormEvent,
    KeyboardEvent,
    RefObject,
} from "react";

import TerminalPrompt from "./TerminalPrompt";

interface TerminalInputProps {
    directory: string;
    onCommand: (command: string) => void;
    inputRef: RefObject<HTMLInputElement | null>;
    commandHistory: string[];
    onClear: () => void;
}

export default function TerminalInput({
    directory,
    onCommand,
    inputRef,
    commandHistory,
    onClear,
    }: TerminalInputProps) {
        const [input, setInput] = useState("");

        const [historyIndex, setHistoryIndex] = useState(-1);

        const draft = useRef("");

        function handleSubmit(
            event: FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        onCommand(input);

        setInput("");
        setHistoryIndex(-1);

        draft.current = "";
    }

    function handleArrowUp() {
        if (commandHistory.length === 0) {
            return;
        }

        if (historyIndex === -1) {
            draft.current = input;

            const lastIndex = commandHistory.length - 1;

            setHistoryIndex(lastIndex);
            setInput(commandHistory[lastIndex]);

            return;
        }

        if (historyIndex > 0) {
            const newIndex = historyIndex - 1;

            setHistoryIndex(newIndex);
            setInput(commandHistory[newIndex]);
        }
    }

    function handleArrowDown() {
        if (historyIndex === -1) {
            return;
        }

        if (historyIndex < commandHistory.length - 1) {
            const newIndex = historyIndex + 1;

            setHistoryIndex(newIndex);
            setInput(commandHistory[newIndex]);

            return;
        }

        setHistoryIndex(-1);
        setInput(draft.current);
    }

    function handleKeyDown(
        event: KeyboardEvent<HTMLInputElement>
    ) {
        if (event.nativeEvent.isComposing) {
            return;
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            handleArrowUp();
            return;
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();
            handleArrowDown();
            return;
        }

        if (event.ctrlKey && event.key.toLowerCase() === "l") {
            event.preventDefault();

            onClear();

            return;
        }

        if (event.ctrlKey && event.key.toLowerCase() === "c") {
            const element = event.currentTarget;

        if (element.selectionStart !== element.selectionEnd) {
            return;
        }

        event.preventDefault();

        setInput("");
        setHistoryIndex(-1);

        draft.current = "";
    }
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
        onChange={(event) => {
            setInput(event.target.value);
            setHistoryIndex(-1);
        }}
        onKeyDown={handleKeyDown}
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