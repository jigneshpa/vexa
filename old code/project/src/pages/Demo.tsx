import React from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Demo = () => {
  const navigate = useNavigate();
  const agents = [
    {
      title: "AI Customer Support",
      description: "Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
      languages: "English, Hindi",
      image: "public/lovable-uploads/5dbea299-26f6-49f1-866c-41ce34c89210.png"
    },
    {
      title: "AI Research agent",
      description: "Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
      languages: "English, Hindi",
      image: "public/lovable-uploads/5dbea299-26f6-49f1-866c-41ce34c89210.png"
    },
    {
      title: "Build your custom agent",
      description: "Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
      languages: "English, Hindi",
      image: "public/lovable-uploads/5dbea299-26f6-49f1-866c-41ce34c89210.png"
    }
  ];

  const handleStartConversation = () => {
    navigate('/home');
  };

  return (
    <main className="flex flex-col min-h-screen bg-[#FDFCFB]">
      <Header />
      <div className="flex flex-col items-center px-4 py-12">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl font-bold text-[#612A74]">Start a new chat</h1>
          <h2 className="text-3xl font-bold text-[#612A74]">With Vexa AI chatbot</h2>
        </div>

        <div className="w-full max-w-[1200px] grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {agents.map((agent, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 space-y-6 shadow-sm">
              <div className="flex items-start gap-4">
                <img
                  src={agent.image}
                  alt={agent.title}
                  className="w-12 h-12 rounded-full"
                />
                <h3 className="text-xl font-semibold">{agent.title}</h3>
              </div>

              <div className="flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4.16699 10H15.8337M15.8337 10L10.8337 5M15.8337 10L10.8337 15" stroke="#666666" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span className="text-gray-600">{agent.languages}</span>
              </div>

              <p className="text-gray-600">{agent.description}</p>

              <Button 
                variant="outline" 
                className="w-full py-6 border-[#612A74] text-[#612A74] hover:bg-[#612A74] hover:text-white"
                onClick={handleStartConversation}
              >
                Start Conversation
              </Button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Demo;
