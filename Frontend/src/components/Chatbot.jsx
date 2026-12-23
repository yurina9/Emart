
import { useContext, useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const Chatbot = () => {
  const { backendUrl } = useContext(ShopContext);

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [isOpen, isSending, messages]);

  const sendMessage = async (event) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || isSending) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: message },
    ]);

    setInput("");
    setIsSending(true);

    try {
      const response = await axios.post(`${backendUrl}/api/chat`, {
        message,
      });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: response.data.answer,
          products: response.data.products || [],
        },
      ]);
    } catch (error) {
      const errorData = error.response?.data;

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text:
            errorData?.answer ||
            errorData?.message ||
            "Sorry, our assistant is unavailable right now. Please try again later.",
          products: errorData?.products || [],
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="ElectroMart shopping assistant"
          className="fixed bottom-20 right-4 z-[60] flex h-[min(75vh,620px)] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl sm:right-6 sm:w-96"
        >

          {/* Header */}
          <header className="flex items-center justify-between bg-blue-600 px-4 py-4 text-white">
            <div>
              <p className="font-semibold text-base">
                ElectroMart Assistant
              </p>

              <p className="text-xs text-blue-100 mt-1">
                Your electronics shopping helper
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-3 py-1 text-xl hover:bg-blue-700 transition"
            >
              ×
            </button>
          </header>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-3"
          >

            {messages.length === 0 && (
              <div className="max-w-[88%] rounded-xl rounded-tl-none bg-white border border-gray-100 p-4 text-sm text-gray-700 shadow-sm">
                <p className="font-semibold text-blue-600 mb-2">
                  Welcome to ElectroMart!
                </p>

                <p>
                  Hi! How can I help you today? You can ask me about
                  electronics, products, orders, delivery, and payments.
                </p>

                <div className="mt-3 space-y-1 text-xs text-gray-500">
                  <p>• Find a laptop</p>
                  <p>• Recommend a smartphone</p>
                  <p>• Ask about available products</p>
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`flex ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-xl p-3 text-sm ${
                    message.role === "user"
                      ? "rounded-br-none bg-blue-600 text-white"
                      : "rounded-bl-none bg-white border border-gray-100 text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="whitespace-pre-wrap">
                    {message.text}
                  </p>

                  {/* Recommended Products */}
                  {message.products?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.products.map((product) => {
                        const productImage = Array.isArray(product.image)
                          ? product.image[0]
                          : product.image;

                        return (
                          <Link
                            key={product._id}
                            to={`/product/${product._id}`}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-2 text-gray-800 hover:border-blue-400 transition"
                          >
                            {productImage && (
                              <img
                                src={productImage}
                                alt={product.name}
                                className="h-14 w-14 rounded-lg bg-gray-50 object-contain p-1"
                              />
                            )}

                            <span className="min-w-0">
                              <span className="block truncate text-xs font-semibold">
                                {product.name}
                              </span>

                              <span className="block text-xs font-semibold text-blue-600 mt-1">
                                Rs. {product.price}
                              </span>

                              <span
                                className={`block text-[11px] mt-1 ${
                                  product.stock > 0
                                    ? "text-green-600"
                                    : "text-red-500"
                                }`}
                              >
                                {product.stock > 0
                                  ? "In Stock"
                                  : "Out of Stock"}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isSending && (
              <div className="flex justify-start">
                <p className="rounded-lg bg-white border p-3 text-xs text-gray-500">
                  ElectroMart Assistant is replying...
                </p>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Information */}
          <p className="px-3 pt-2 text-[11px] text-gray-400">
            Responses are based on the store's available information.
          </p>

          {/* Input Form */}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-gray-100 bg-white p-3"
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={500}
              aria-label="Message the shopping assistant"
              placeholder="Ask about electronics..."
              className="min-w-0 flex-1 rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 transition"
            />

            <button
              type="submit"
              disabled={isSending || !input.trim()}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              Send
            </button>
          </form>

        </section>
      )}

      {/* Floating Chat Button */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? "Close shopping assistant"
            : "Open shopping assistant"
        }
        className="fixed bottom-5 right-4 z-[60] flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-700 transition duration-300 sm:right-6"
      >
        <span className="text-lg">💬</span>
        {isOpen ? "Close Chat" : "Chat with us"}
      </button>
    </>
  );
};

export default Chatbot;
