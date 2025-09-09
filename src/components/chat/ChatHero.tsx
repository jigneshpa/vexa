// ChatHero.tsx
import React, { useState } from "react";
import { useConversation } from "@11labs/react";
import { useLocation } from "react-router-dom";

export const ChatHero: React.FC = () => {
  const [isConversationActive, setIsConversationActive] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("en");

  const location = useLocation();
  const { agentId } = location.state || {};

  const conversation = useConversation({
    onConnect: () => console.log("Connected"),
    onDisconnect: () => console.log("Disconnected"),
    onMessage: (message) => console.log("Message:", message),
    onError: (error) => console.error("Error:", error),
  });

  const startConversation = async () => {
    console.log("Starting conversation with agent:", agentId, "and language:", selectedLanguage);

    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      await conversation.startSession({
        agentId: agentId || "XabqnwlhQf0xe3M4Ew7p", // fallback agent
        language: selectedLanguage,
      });

      setIsConversationActive(true);
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  };

  const endConversation = async () => {
    await conversation.endSession();
    setIsConversationActive(false);
    setShowEndModal(false);
  };

  return (
    <section className="flex flex-col items-center gap-10 px-0 py-[45px]">
      <h1 className="text-[#401A4D] text-[40px] font-semibold text-center">
        <span>Start a new chat</span>
        <br />
        <span>With Vexa AI chatbot</span>
      </h1>

      <div className="w-[309px] h-[309px] shadow-[0px_0px_10px_0px_#DE737A] flex items-center justify-center rounded-full">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/9432144572ec469a0742bdd1bfe7cdf47bdc8bd7?placeholderIfAbsent=true"
          className="w-[298px] h-[298px] rounded-full"
          alt="Chat with Vexa AI"
        />
      </div>

      <div className="flex items-center gap-2">
        {!isConversationActive ? (
          <button
            onClick={startConversation}
            className="px-6 py-2 rounded-full bg-[#612A74] hover:bg-[#4e2260] text-white text-sm"
          >
            Start Conversation
          </button>
        ) : (
          <button
            onClick={() => setShowEndModal(true)}
            className="px-6 py-2 rounded-full bg-[#FF4C4C] hover:bg-[#e03e3e] text-white text-sm"
          >
            End Conversation
          </button>
        )}
      </div>

      <p className="max-w-6xl text-center text-[#827487] text-base leading-5">
        Welcome! 🎙 I'm your AI-powered market research moderator!
        <span className="block mt-1">
          Before we begin,
          <strong> please select your preferred language </strong>
          to ensure a smooth conversation. Just
          <strong> tap the mic </strong> and start speaking—I'll guide the discussion, ask follow-up questions.
        </span>
        
      </p>
      <p className="max-w-6xl text-center text-[#827487] text-base leading-5">
        Vexa can make mistakes. Please verify it on your end.
      </p>

      {showEndModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h2 className="text-xl font-semibold text-center text-[#401A4D]">End Conversation</h2>
            <p className="text-center text-gray-700 mt-4">Are you sure you want to end this?</p>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={() => setShowEndModal(false)}
                className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={endConversation}
                className="px-4 py-2 rounded bg-[#FF4C4C] text-white hover:bg-[#e03e3e]"
              >
                End Now
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
