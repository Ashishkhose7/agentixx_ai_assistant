"use client";

import { useChat } from "../hooks/useChat";

export default function ChatDemo() {
  const { messages, userQuery, setUserQuery, fetchData, isLoading, isTyping } = useChat();

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchData();
  };

  return (
    <div className="glass-card-glow-chat p-6 text-left">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500/20 text-sm font-semibold text-cyan-200">
            AI
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Agentixx Assistant</p>
            <p className="text-xs text-cyan-200">Online • Responding instantly</p>
          </div>
        </div>
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
          Live Preview
        </span>
      </div>

      <div className="mt-6 space-y-4">
        {messages.map((message) => {
          const isAssistant = message.role === "assistant";
          const content = message.loading
            ? "Thinking..."
            : message.displayContent || message.content || "";

          return (
            <div
              key={message.id}
              className={
                isAssistant
                  ? "flex items-start gap-3"
                  : "flex items-start justify-end gap-3"
              }
            >
              {isAssistant ? (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-semibold text-cyan-200">
                  AI
                </div>
              ) : null}

              <div
                className={
                  isAssistant
                    ? "glass-card max-w-xl px-4 py-3 text-sm text-gray-100"
                    : "glass-card max-w-xl bg-cyan-500/10 px-4 py-3 text-sm text-gray-100"
                }
              >
                {content}
              </div>

              {!isAssistant ? (
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white">
                  You
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <form className="mt-6 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
        <input
          className="w-full rounded-xl border border-cyan-500/20 bg-[hsl(222_47%_8%)] px-4 py-3 text-sm text-white placeholder:text-gray-400 focus:border-cyan-400 focus:outline-none disabled:opacity-60"
          placeholder="Ask Agentixx anything..."
          value={userQuery}
          onChange={(event) => setUserQuery(event.target.value)}
          disabled={isLoading || isTyping}
        />
        <button
          className="rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-gray-900 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          type="submit"
          disabled={isLoading || isTyping}
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}
