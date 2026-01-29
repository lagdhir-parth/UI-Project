import React, { useState, useEffect, useRef } from "react";

// Initial message to start the chat
const initialMessages = [
  {
    text: "May I help you? I can provide quick information about our services.",
    sender: "bot",
  },
];

const botReplies = [
  {
    text: "Thank you for your question! I'm fetching that information for you now.",
    sender: "bot",
  },
  { text: "I'm happy to help you with that!", sender: "bot" },
  {
    text: "I'm on it! I'll get that information for you right away.",
    sender: "bot",
  },
  { text: "I'm glad you asked that!", sender: "bot" },
  {
    text: "I'm working on it! I'll have the information for you in just a moment.",
    sender: "bot",
  },
];

const AI_Logo = () => {
  const [clicked, setClicked] = useState(false);
  const [chatInp, setChatInp] = useState("");
  // New state to hold the conversation history
  const [messages, setMessages] = useState(initialMessages);

  const handleChange = (e) => {
    setChatInp(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userMessage = chatInp.trim();

    if (!userMessage) return; // Prevent sending empty messages

    // 1. Add the user's message to the history
    const newUserMessage = { text: userMessage, sender: "user" };

    // 2. Define the bot's immediate reply
    const botReply = botReplies[Math.floor(Math.random() * botReplies.length)];

    // 3. Update the messages state with both the user message and the bot's reply
    // Note: We use a functional update to ensure we have the latest state
    setMessages((prevMessages) => [...prevMessages, newUserMessage, botReply]);

    // 4. Clear the input field
    setChatInp("");
  };

  // --- Utility for the Chat Display ---
  const MessageBubble = ({ message }) => {
    const isUser = message.sender === "user";

    // Dynamically apply Tailwind classes based on the sender
    const bubbleClasses = isUser
      ? "ml-auto bg-pink-500 text-white" // User messages: right-aligned, pink background
      : "mr-auto bg-[#ffffff1a] text-white"; // Bot messages: left-aligned, gray background

    return (
      <div className={`flex mb-4 ${isUser ? "justify-end" : "justify-start"}`}>
        <div className={`p-3 text-sm max-w-[75%] rounded-lg ${bubbleClasses}`}>
          {message.text}
        </div>
      </div>
    );
  };

  // 1. Create a ref for the chat container div
  const chatContainerRef = useRef(null);

  // 2. Create a ref for the *last* message (the anchor for scrolling)
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    // This is the simplest way to scroll the last element into view
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // --- Component Render ---
  return (
    <div>
      {/* CHAT WINDOW */}
      <div
        className={`card fixed bottom-[100px] right-[30px] h-[500px] w-[350px] rounded-xl overflow-hidden shadow-2xl z-1000 ${
          clicked ? "block" : "hidden"
        } flex flex-col justify-between opacity-90 border border-[#ffffff2b] bg-gray-900 text-white`}
      >
        {/* Header */}
        <div className="flex p-3 items-center bg-linear-to-r from-[#ff2a6d] to-[#d4af37] text-white">
          <div className="flex justify-center items-center text-xl">
            <i className="fa-solid fa-robot"></i>
          </div>
          <p className="text-[1.2rem] font-bold pl-3">AI Assistant</p>
        </div>

        {/* Chat Display Area (The middle div) */}
        <div
          className="flex-1 w-full bg-black p-4 overflow-y-auto custom-scrollbar"
          ref={chatContainerRef}
        >
          {messages.map((message, index) => (
            <MessageBubble key={index} message={message} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Form */}
        <form
          className="flex justify-between items-center bg-[#19191ef2] p-2 border-t border-[#ffffff2b]"
          onSubmit={handleSubmit}
        >
          <input
            className="flex-1 border border-transparent bg-transparent p-2 focus:outline-none focus:border-[#ff2a6d] rounded-md transition duration-250 placeholder:text-[#ffffffb3]"
            type="text"
            placeholder="Type your message..."
            onChange={handleChange}
            value={chatInp}
          />
          <div className="flex justify-center items-center h-full w-10 cursor-pointer text-[#ff2a6d] text-xl">
            <button type="submit">
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </form>
      </div>

      {/* CHAT TOGGLE BUTTON */}
      <div
        onClick={() => {
          setClicked(!clicked); // Toggles the state directly
        }}
        className="size-[55px] fixed bottom-[30px] right-[30px] flex justify-center items-center text-[1.5rem] cursor-pointer z-1000 bg-linear-to-r from-[#ff2a6d] to-[#d4af37] text-white rounded-full logoBox hover:scale-110 transition-transform duration-250"
      >
        <i className="fa-solid fa-robot"></i>
      </div>
    </div>
  );
};

export default AI_Logo;
