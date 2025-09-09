import React from "react";
import { Header } from "@/components/layout/Header";
import { ChatHero } from "@/components/chat/ChatHero";

const Index: React.FC = () => {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css"
      />
      <main className="flex flex-col items-center w-full min-h-screen bg-white">
        <Header />
        <ChatHero />
      </main>
    </>
  );
};

export default Index;
