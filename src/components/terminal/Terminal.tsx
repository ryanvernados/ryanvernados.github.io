"use client";

import { useEffect, useRef, useState } from "react";

import TerminalHeader from "./TerminalHeader";
import TerminalHistory from "./TerminalHistory";
import TerminalInput from "./TerminalInput";

import { executeCommand } from "@/lib/terminal/executeCommand";

import type { TerminalEntry } from "@/types/terminal";

export default function Terminal() {
    const [history, setHistory] = useState<TerminalEntry[]>(
        () => [
            {
            id: 0,
            command: "ls",
            output: executeCommand("ls", {
                directory: "~",
                history: [],
            }),
            directory: "~",
            },
        ]
    );

    const [commandHistory, setCommandHistory] =
        useState<string[]>([]);

    const [isMaximized, setIsMaximized] = useState(false);

    const directory = "~";

    const inputRef = useRef<HTMLInputElement>(null);

    const scrollRef = useRef<HTMLDivElement>(null);

    //
    const nextId = useRef(1);

  // Execute a command
    function handleCommand(command: string) {
        const trimmedCommand = command.trim();

        const updatedHistory = trimmedCommand
            ? [...commandHistory, trimmedCommand]
            : commandHistory;

        if (trimmedCommand) {
            setCommandHistory(updatedHistory);
        }

        if (trimmedCommand === "clear") {
            setHistory([]);
            return;
        }

        const output = executeCommand(trimmedCommand, {
            directory,
            history: updatedHistory,
        });

        const newEntry: TerminalEntry = {
            id: nextId.current++,
            command,
            output,
            directory,
        };

        setHistory((previousHistory) => [
            ...previousHistory,
            newEntry,
        ]);
    }

    // Toggle terminal size
    function toggleMaximize() {
        setIsMaximized((previous) => !previous);

        inputRef.current?.focus();
    }

    // Focus the command input
    function focusInput() {
        if (window.getSelection()?.toString()) {
        return;
        }

        inputRef.current?.focus();
    }

    // Display help
    function handleHelp() {
        handleCommand("help");

        inputRef.current?.focus();
    }

    // Scroll to the latest command
    useEffect(() => {
        const container = scrollRef.current;

        if (container) {
        container.scrollTop = container.scrollHeight;
        }
    }, [history, isMaximized]);

    // Restore terminal using Escape
    useEffect(() => {
        if (!isMaximized) return;

        function handleEscape(event: KeyboardEvent) {
        if (event.key === "Escape") {
            setIsMaximized(false);
        }
        }

        window.addEventListener("keydown", handleEscape);

        return () => {
        window.removeEventListener("keydown", handleEscape);
        };
    }, [isMaximized]);

    return (
        <section
        aria-label="Interactive terminal"
        className={`
            flex flex-col
            border border-border
            bg-background
            font-mono text-base leading-relaxed
            focus-within:border-primary/50
            ${
            isMaximized
                ? "fixed inset-0 z-50 h-dvh"
                : "relative h-72 w-full"
            }
        `}
        >
        {/* Terminal controls */}
        <div className="absolute right-4 top-4 z-10">
            <TerminalHeader
            isMaximized={isMaximized}
            onToggleMaximize={toggleMaximize}
            onHelp={handleHelp}
            />
        </div>

        {/* Scrollable terminal content */}
        <div
            ref={scrollRef}
            onClick={focusInput}
            className="
            min-h-0 flex-1
            cursor-text overflow-y-auto
            p-3 pt-12 sm:pt-3 sm:pr-32
            "
        >
            <TerminalHistory history={history} />

            <TerminalInput
                directory={directory}
                onCommand={handleCommand}
                inputRef={inputRef}
                commandHistory={commandHistory}
                onClear={() => setHistory([])}
            />
        </div>
        </section>
    );
}