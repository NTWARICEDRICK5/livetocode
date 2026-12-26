import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Bot, Send, X, Loader2, Sparkles, BookOpen } from "lucide-react";
import type { MentorRequest } from "@/lib/mentor";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_SUGGESTIONS = [
  "Explain a programming concept",
  "Help me debug my code",
  "Teach me Python",
  "Help me build a project",
  "Explain system architecture",
];

const GREETINGS = [
  "Hey, I'm CodeLearn AI. What can I help you with?",
  "Stuck on a coding problem? I'm here to help!",
  "What are we building today?",
];

const renderMarkdown = (text: string) => {
  const blocks = text.split(/```/);
  return blocks.map((block, i) => {
    if (i % 2 === 1) {
      const nl = block.indexOf("\n");
      const code = nl >= 0 ? block.slice(nl + 1) : block;
      return (
        <pre
          key={i}
          className="my-2 p-3 rounded-lg bg-background/80 border border-border overflow-x-auto text-xs font-mono"
        >
          <code>{code.replace(/\n$/, "")}</code>
        </pre>
      );
    }
    return (
      <p key={i} className="whitespace-pre-wrap leading-relaxed break-words">
        {block
          .replace(/^#{1,6}\s*/gm, "")
          .replace(/\*\*(.+?)\*\*/g, "$1")
          .replace(/`/g, "")}
      </p>
    );
  });
};

const TutorChat = () => {
  const [open, setOpen] = useState(false);
  const [greeting, setGreeting] = useState<string | null>(null);
  const dismissedGreeting = useRef(false);
  const openRef = useRef(false);
  openRef.current = open;
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your CodeLearn AI Mentor. I'm here to help you understand programming, solve problems, debug code and develop your engineering skills.\n\nWhat can I help you with today?",
    },
  ]);
  const [lessonContext, setLessonContext] = useState<string | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>(DEFAULT_SUGGESTIONS);
  const endRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const { pathname, search } = useLocation();

  // keep the latest context available to `send` without re-registering listeners
  const contextRef = useRef<string | null>(null);
  contextRef.current = lessonContext;
  const sendRef = useRef<(t: string) => void>(() => {});

  const launchMentor = () => {
    previousFocus.current = document.activeElement as HTMLElement;
    setGreeting(null);
    setOpen(true);
  };

  useEffect(() => {
    // Greetings are quiet, session-only, and never interrupt an open conversation.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let hide: ReturnType<typeof setTimeout>;
    const show = () => {
      if (dismissedGreeting.current || openRef.current || document.visibilityState !== "visible") return;
      setGreeting(GREETINGS[index % GREETINGS.length]);
      index += 1;
      hide = setTimeout(() => setGreeting(null), 10000);
    };
    const first = setTimeout(show, 6000);
    const occasional = setInterval(show, 120000);
    return () => {
      clearTimeout(first);
      clearTimeout(hide);
      clearInterval(occasional);
    };
  }, []);

  useEffect(() => {
    const openHandler = (e: Event) => {
      const detail = (e as CustomEvent<MentorRequest>).detail;
      if (!openRef.current) previousFocus.current = document.activeElement as HTMLElement;
      setGreeting(null);
      setOpen(true);
      if (detail?.context !== undefined) {
        setLessonContext(detail.context ?? null);
        contextRef.current = detail.context ?? null;
      }
      if (detail?.topic !== undefined) setTopic(detail.topic ?? null);
      setSuggestions(detail?.suggestions?.length ? detail.suggestions : DEFAULT_SUGGESTIONS);
      if (detail?.prompt) sendRef.current(detail.prompt);
    };
    window.addEventListener("open-ai-mentor", openHandler);
    return () => window.removeEventListener("open-ai-mentor", openHandler);
  }, []);

  useEffect(() => {
    const pane = endRef.current?.parentElement;
    if (pane) pane.scrollTop = pane.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!open) {
      if (previousFocus.current) {
        const target = previousFocus.current.isConnected ? previousFocus.current : launcherRef.current;
        target?.focus({ preventScroll: true });
        previousFocus.current = null;
      }
      return;
    }
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);


  const send = async (text: string) => {
    const question = text.trim();
    if (!question || busy) return;
    setError(null);
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...next, { role: "assistant", content: "" }]);
    setBusy(true);

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-tutor`;
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: next,
          context: [
            `The learner is currently on the CodeLearn page "${pathname}${search}".`,
            contextRef.current ?? "",
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });

      if (!res.ok || !res.body) {
        const info = await res.json().catch(() => ({ error: "Something went wrong." }));
        throw new Error(info.error || "Something went wrong.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const payload = line.slice(6).trim();
          if (payload === "[DONE]") continue;
          try {
            const delta = JSON.parse(payload).choices?.[0]?.delta?.content;
            if (delta) {
              answer += delta;
              setMessages([...next, { role: "assistant", content: answer }]);
            }
          } catch {
            /* partial chunk */
          }
        }
      }
      if (!answer) throw new Error("No response from the mentor. Try again.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setMessages(next);
    } finally {
      setBusy(false);
    }
  };

  sendRef.current = send;

  if (!open) {
    return (
      <>
      {greeting && <div className="fixed bottom-24 right-5 z-50 max-w-[min(280px,calc(100vw-2.5rem))] rounded-xl border border-primary/25 bg-card shadow-xl flex items-start p-2 animate-fade-in">
        <button onClick={launchMentor} className="text-left px-2 py-2 text-xs leading-relaxed text-foreground">{greeting}</button>
        <button aria-label="Dismiss mentor greeting" onClick={() => { dismissedGreeting.current = true; setGreeting(null); }} className="p-2 text-muted-foreground hover:text-foreground"><X className="w-3.5 h-3.5" /></button>
      </div>}
      <Tooltip>
      <TooltipTrigger asChild>
      <button
        ref={launcherRef}
        onClick={launchMentor}
        aria-label="Open AI Mentor"
        aria-haspopup="dialog"
        aria-expanded={false}
        className="mentor-launcher fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-2xl border border-primary/30 bg-gradient-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform"
      >
        <Bot className="mentor-bot w-7 h-7" aria-hidden="true" />
        <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary border-2 border-background" aria-hidden="true" />
      </button>
      </TooltipTrigger>
      <TooltipContent side="left">Ask CodeLearn AI</TooltipContent>
      </Tooltip>
      </>
    );
  }

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="mentor-title" className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[420px] z-50 h-[70dvh] max-h-[640px] flex flex-col card-glass rounded-2xl border border-primary/30 overflow-hidden shadow-2xl">
      <header className="flex items-center gap-2 px-4 py-3 border-b border-border/60 bg-card/60">
        <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
          <Bot className="w-4 h-4 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <div id="mentor-title" className="text-sm font-bold">AI Mentor</div>
          <div className="text-[11px] text-muted-foreground truncate">
            {topic ? `Lesson: ${topic}` : "Explain · Demo · Practice · Check"}
          </div>
        </div>
        <button
          ref={closeRef}
          onClick={() => setOpen(false)}
          aria-label="Close AI Mentor"
          className="p-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/60"
        >
          <X className="w-4 h-4" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 text-sm">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.role === "user"
                ? "ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-primary/15 border border-primary/25 px-3 py-2"
                : "max-w-[92%] rounded-2xl rounded-bl-sm bg-secondary/50 border border-border/60 px-3 py-2"
            }
          >
            {m.role === "assistant" && !m.content && busy ? (
              <span className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="w-3.5 h-3.5 animate-spin" /> Thinking…
              </span>
            ) : (
              renderMarkdown(m.content)
            )}
          </div>
        ))}

        {messages.length === 1 && (
          <div className="space-y-2 pt-2">
            {lessonContext && (
              <div className="flex items-start gap-1.5 text-[11px] text-primary/90 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2">
                <BookOpen className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>Answers are grounded in this lesson's objectives and exercises.</span>
              </div>
            )}
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Try asking
            </div>
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="block w-full text-left text-xs px-3 py-2 rounded-lg border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {error && <p className="text-xs text-destructive">{error}</p>}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="p-3 border-t border-border/60 flex items-end gap-2 bg-card/60"
      >
        <textarea
          aria-label="Message AI Mentor"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send(input);
            }
          }}
          rows={1}
          placeholder="Ask anything, or paste your code…"
          className="flex-1 resize-none bg-background/70 border border-border rounded-xl px-3 py-2 text-sm outline-none focus:border-primary/60 max-h-32"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="p-2.5 rounded-xl bg-gradient-primary text-primary-foreground disabled:opacity-40"
          aria-label="Send message"
        >
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>
    </div>
  );
};

export default TutorChat;
