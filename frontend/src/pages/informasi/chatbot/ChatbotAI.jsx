import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiTrash2 } from "react-icons/fi";

const createDummyResponse = () => {
  return "Halo! Saya masih menggunakan mode demo. Nantinya saya dapat membantu menjawab pertanyaan mengenai kondisi stok bahan baku, stok menipis, riwayat pergerakan stok, dan rekomendasi kebutuhan bahan produksi Kane Dimsum.";
};

export default function ChatbotAI() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState("");
  const [isSending, setIsSending] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const hasConversation = messages.length > 0;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isSending]);

  const handleSend = (event) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isSending) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: trimmedQuestion,
    };

    setMessages((previous) => [...previous, userMessage]);
    setQuestion("");
    setIsSending(true);

    // Respons sementara untuk tampilan frontend.
    // Nantinya diganti dengan request ke backend Gemini API.
    setTimeout(() => {
      const botMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: createDummyResponse(),
      };

      setMessages((previous) => [...previous, botMessage]);
      setIsSending(false);
      inputRef.current?.focus();
    }, 800);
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
        {hasConversation && (
          <div className="mb-4 flex shrink-0 items-center justify-between border-b border-app-border pb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                <FiMessageCircle size={21} />
              </div>

              <div>
                <h2 className="text-sm font-semibold text-heading">
                  Chatbot AI Kane Dimsum
                </h2>
                <p className="text-xs text-default">
                  Asisten informasi stok bahan baku
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClear}
              disabled={isSending}
              className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-default transition hover:bg-primary-light hover:text-primary disabled:opacity-40"
            >
              <FiTrash2 size={15} />
              <span className="hidden sm:inline">Hapus Percakapan</span>
            </button>
          </div>
        )}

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
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Tanya seputar kondisi bahan baku!"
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
              Chatbot AI Kane Dimsum · Mode Demo
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
