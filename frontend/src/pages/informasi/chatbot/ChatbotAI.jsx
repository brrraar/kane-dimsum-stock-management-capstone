import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiTrash2 } from "react-icons/fi";
import api from "../../../services/api";

const MODELS = [
  { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash" },
  { id: "gpt-6-luna", label: "GPT-6 Luna" },
];

export default function ChatbotAI() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [model, setModel] = useState("gemini-3.8-flash");
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const hasConversation = messages.length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isSending]);

  const handleSend = async (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isSending) return;

    const selectedModel = model;
    const userMessage = {
      id: Date.now(),
      role: "user",
      content: trimmedQuestion,
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setIsSending(true);

    try {
      const response = await api.post(
        "/chat",
        {
          pertanyaan: trimmedQuestion,
          model: selectedModel,
        },
        { timeout: 180000 },
      );
      const data = response.data || {};
      const botMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: data.jawaban || data.message || "Tidak ada respons.",
        model: selectedModel,
        intent: data.intent,
        latensi: data.latensi,
        biaya_usd: data.biaya_usd,
      };
      setMessages((previous) => [...previous, botMessage]);
    } catch (error) {
      const errMsg =
        error.response?.data?.message ||
        "Layanan Chatbot AI sedang tidak tersedia. Pastikan backend dan AI service aktif.";
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: errMsg,
        },
      ]);
    } finally {
      setIsSending(false);
      inputRef.current?.focus();
    }
  };

  const handleClear = () => {
    setMessages([]);
    setQuestion("");
    setIsSending(false);
    inputRef.current?.focus();
  };

  return (
    <div className="h-[calc(100vh-120px)] min-h-[500px] w-full rounded-xl bg-app-card p-4 shadow-sm sm:p-6">
      <div className="flex h-full flex-col">
        {/* Conversation Header */}
        <div className="mb-4 flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-app-border pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <FiMessageCircle size={21} />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-heading">
                Chatbot AI Kane Dimsum
              </h2>
              <p className="text-xs text-default">
                Asisten stok bahan baku, produk, pemesanan & SOP (RAG + Intent)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="llm-model" className="text-xs font-medium text-default">
              Model:
            </label>
            <select
              id="llm-model"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              disabled={isSending}
              className="rounded-lg border border-app-border bg-app-card px-2.5 py-1.5 text-xs font-medium text-heading outline-none focus:border-primary"
            >
              {MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>

            {hasConversation && (
              <button
                type="button"
                onClick={handleClear}
                disabled={isSending}
                className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
              >
                <FiTrash2 size={15} />
                <span className="hidden sm:inline">Hapus Percakapan</span>
              </button>
            )}
          </div>
        </div>

        {/* Chat Content */}
        <div className="flex min-h-0 flex-1 flex-col">
          {!hasConversation ? (
            /* Empty State */
            <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-white shadow-sm">
                <FiMessageCircle size={42} strokeWidth={2.2} />
              </div>

              <h1 className="mt-5 text-base font-bold text-primary sm:text-lg">
                Halo! Ada yang bisa saya bantu?
              </h1>
              <p className="mt-2 max-w-md text-xs text-default">
                Tanyakan kondisi stok bahan baku, harga produk, cara pemesanan, atau penanganan keluhan Kane Dimsum.
              </p>
            </div>
          ) : (
            /* Conversation */
            <div className="flex-1 space-y-5 overflow-y-auto px-1 py-3 sm:px-3">
              {messages.map((message) => {
                const isUser = message.role === "user";

                return (
                  <div
                    key={message.id}
                    className={`flex w-full items-start gap-3 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        <FiMessageCircle size={24} />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed shadow-sm sm:max-w-[70%] ${
                        isUser
                          ? "rounded-tr-sm bg-primary text-white"
                          : "rounded-tl-sm border border-app-border bg-app-card text-heading"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      {!isUser && message.intent && (
                        <div className="mt-2 flex flex-wrap gap-1.5 text-[10px] text-default">
                          <span className="rounded bg-app-bg px-1.5 py-0.5">
                            intent: {message.intent}
                          </span>
                          {message.model && (
                            <span className="rounded bg-app-bg px-1.5 py-0.5">
                              {message.model}
                            </span>
                          )}
                          {message.latensi !== undefined && (
                            <span className="rounded bg-app-bg px-1.5 py-0.5">
                              {message.latensi}s
                            </span>
                          )}
                          {message.biaya_usd !== undefined && (
                            <span className="rounded bg-app-bg px-1.5 py-0.5">
                              ${Number(message.biaya_usd).toFixed(6)}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {isSending && (
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <FiMessageCircle size={24} />
                  </div>

                  <div className="rounded-xl rounded-tl-sm border border-app-border bg-app-bg px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="mt-4 shrink-0">
          <div className="flex items-center gap-2 rounded-lg border border-app-border bg-app-card px-3 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-light">
            <input
              ref={inputRef}
              type="text"
              maxLength={500}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Tanya seputar stok bahan baku, produk, atau SOP..."
              disabled={isSending}
              className="w-full min-w-0 bg-transparent py-3 text-sm text-heading outline-none placeholder:text-default/80 disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={!question.trim() || isSending}
              aria-label="Kirim pesan"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-default transition hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              <FiSend size={19} />
            </button>
          </div>

          {hasConversation && (
            <p className="mt-2 text-center text-[10px] text-default">
              Chatbot AI Kane Dimsum · {MODELS.find((m) => m.id === model)?.label}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
