"use client";

import { useCallback, useState } from "react";

const initialMessages = [];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function useChat() {
  const [messages, setMessages] = useState(initialMessages);
  const [userQuery, setUserQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const typeResponse = useCallback(async (messageId, fullText, speed = 12) => {
    if (!fullText) {
      return;
    }

    setIsTyping(true);
    for (let i = 0; i < fullText.length; i += 1) {
      const typed = fullText.slice(0, i + 1);
      setMessages((prev) =>
        prev.map((msg) => (msg.id === messageId ? { ...msg, displayContent: typed } : msg))
      );
      await sleep(speed);
    }
    setIsTyping(false);
  }, []);

  const fetchData = useCallback(async () => {
    const trimmed = userQuery.trim();
    if (!trimmed || isTyping || isLoading) return;

    const userId = Date.now();
    const assistantId = userId + 1;

    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", content: trimmed, displayContent: trimmed },
      { id: assistantId, role: "assistant", loading: true, displayContent: "" },
    ]);

    setUserQuery("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/hf-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Request failed");
      }

      const answer = data?.answer || "";
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? { ...msg, loading: false, content: answer, displayContent: "" }
            : msg
        )
      );

      await typeResponse(assistantId, answer);
    } catch (error) {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                loading: false,
                content: "Something went wrong. Please try again.",
                displayContent: "Something went wrong. Please try again.",
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, [userQuery, isTyping, isLoading, typeResponse]);

  return {
    messages,
    userQuery,
    setUserQuery,
    fetchData,
    isTyping,
    isLoading,
  };
}
