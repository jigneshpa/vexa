// Demo.tsx
import React from "react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Demo = () => {
  const navigate = useNavigate();

  const agentIdMap: Record<string, string> = {
    "Market Researcher": "XabqnwlhQf0xe3M4Ew7p",
    "Financial Analyst": "Unkgv0cC4JqBDw2cagff",
    "Therapist": "agent_01jvw26stnftmtkbac1q9kpsyy",
  };

  const agents = [
    {
      title: "Market Researcher",
      description: "Expert in understanding consumer behaviour and market trends to uncover actionable insights. Skilled at designing and conducting research that drives innovation and improves customer experiences.",
      languages: "English, Hindi",
      image: "lovable-uploads/mframe.png",
    },
    {
      title: "Financial Analyst",
      description: "Leverages advanced data analysis and market insights to evaluate financial performance, identify investment opportunities, and support strategic decision-making. Experienced in interpreting complex datasets to deliver actionable recommendations that drive growth and profitability.",
      languages: "English, Hindi",
      image: "lovable-uploads/frame3.png",
    },
    {
      title: "Therapist",
      description: "Provides empathetic, confidential support to individuals seeking mental and emotional wellbeing. Uses evidence-based approaches to help clients manage stress, overcome challenges, and achieve personal growth.",
      languages: "English, Hindi",
      image: "lovable-uploads/frame2.jpg",
    },
  ];

  const handleStartConversation = (agentId: string) => {
    navigate('/home', { state: { agentId } });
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
  className="flex items-center justify-center py-3 px-6 rounded-full
    bg-gradient-to-r from-[#612A74] to-[#FA8072]
    text-white hover:text-white !text-white
    border-none cursor-pointer text-lg font-semibold shadow-md
    hover:from-[#734188] hover:to-[#f99787] hover:translate-y-[-0px]
    md:py-2.5 md:px-5 md:text-base"
  onClick={() => handleStartConversation(agentIdMap[agent.title])}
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
