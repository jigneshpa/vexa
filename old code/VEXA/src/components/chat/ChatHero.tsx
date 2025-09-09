// ChatHero.tsx
import React, { useState } from "react";
import { useConversation } from "@11labs/react"; // Assuming you have this hook imported
import { LanguageSelector } from "./LanguageSelector";

export const ChatHero: React.FC = () => {
  const [isConversationActive, setIsConversationActive] = useState(false);
  const [showEndModal, setShowEndModal] = useState(false); // New modal state
  const [selectedLanguage, setSelectedLanguage] = useState("en"); // Default language: English

  const conversation = useConversation({
    onConnect: () => console.log("Connected"),
    onDisconnect: () => console.log("Disconnected"),
    onMessage: (message) => console.log("Message:", message),
    onError: (error) => console.error("Error:", error),
  });

  // Function to start the conversation
  const startConversation = async () => {
    console.log("Starting conversation with language:", selectedLanguage); // Debugging: log language before starting the session

    try {
      // Request for audio permissions
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Start the conversation session with the selected language
      await conversation.startSession({
        agentId: "XabqnwlhQf0xe3M4Ew7p", // Example agent ID
        language: selectedLanguage, // Pass the selected language here
      });

      setIsConversationActive(true); // Set conversation as active
    } catch (error) {
      console.error("Failed to start conversation:", error);
    }
  };

  // Function to end the conversation
  const endConversation = async () => {
    await conversation.endSession();
    setIsConversationActive(false); // End the conversation session
    setShowEndModal(false); // Close modal
  };

  // Handle language change from LanguageSelector
  const handleLanguageChange = (language: string) => {
    console.log("Language selected: ", language); // Debugging: log selected language
    setSelectedLanguage(language); // Update the selected language state
  };

  return (
    <section className="flex flex-col items-center gap-10 px-0 py-[45px]">
      <h1 className="text-[#401A4D] text-[40px] font-semibold text-center">
        <span>Start a new chat</span>
        <br />
        <span>With Vexa AI chatbot</span>
      </h1>

      {/* Avatar Image */}
      <div className="w-[309px] h-[309px] shadow-[0px_0px_10px_0px_#DE737A] flex items-center justify-center rounded-full">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/9432144572ec469a0742bdd1bfe7cdf47bdc8bd7?placeholderIfAbsent=true"
          className="w-[298px] h-[298px] rounded-full"
          alt="Chat with Vexa AI"
        />
      </div>

      {/* Button and Language Selector */}
      <div className="flex items-center gap-2">
        {!isConversationActive ? (
          <>
            <button
              onClick={startConversation}
              className="px-6 py-2 rounded-full bg-[#612A74] hover:bg-[#4e2260] text-white text-sm"
            >
              Start Conversation
            </button>
            
           {/*  <LanguageSelector onLanguageChange={handleLanguageChange} />  */}
          </>
        ) : (
          <button
            onClick={() => setShowEndModal(true)} // Open modal to confirm end of conversation
            className="px-6 py-2 rounded-full bg-[#FF4C4C] hover:bg-[#e03e3e] text-white text-sm"
          >
            End Conversation
          </button>
        )}
      </div>

      {/* Description */}
      <p className="max-w-6xl text-center text-[#827487] text-base leading-5">
        Welcome! 🎙 I'm your AI-powered market research moderator!
        <span className="block mt-1">
          Before we begin,
          <strong> please select your preferred language </strong>
          to ensure a smooth conversation. Just
          <strong> tap the mic </strong> and start speaking—I'll guide the discussion, ask follow-up questions.
        </span>
      </p>

      {/* Modal for ending conversation */}
      {showEndModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-lg max-w-sm w-full p-6">
            <h2 className="text-xl font-semibold text-center text-[#401A4D]">End Conversation</h2>
            <p className="text-center text-gray-700 mt-4">Are you sure you want to end this?</p>
            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={() => setShowEndModal(false)} // Close the modal without ending the conversation
                className="px-4 py-2 rounded bg-gray-200 text-gray-800 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={endConversation} // End the conversation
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
