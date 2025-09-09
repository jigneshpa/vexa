import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { User, Mail, MessageSquare } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const Contact: React.FC = () => {
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [purpose, setPurpose] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const response = await fetch("https://vexa-backend.greybatter.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ companyName, email, purpose, description }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Message sent successfully!");
        setCompanyName("");
        setEmail("");
        setPurpose("");
        setDescription("");
      } else {
        toast.error(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Network error. Please try again later.");
    }
  };

  return (
    <main className="flex flex-col items-center w-full min-h-screen bg-[#FDFCFB]">
      <Header />
      <div className="flex w-full max-w-[1200px] px-6 py-12 gap-8 mt-8">
        <div className="flex-1">
          <h1 className="text-[40px] font-bold text-[#612A74] mb-10">Contact us</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Input
                type="text"
                placeholder="Enter your Company Name"
                className="pl-10 py-6 bg-white rounded-2xl border-gray-200"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>

            <div className="relative">
              <Input
                type="email"
                placeholder="Enter your Email"
                className="pl-10 py-6 bg-white rounded-2xl border-gray-200"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            </div>

            <Select onValueChange={setPurpose} value={purpose}>
              <SelectTrigger className="py-6 bg-white rounded-2xl border-gray-200" required>
                <SelectValue placeholder="Select Purpose" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Customer Support">Customer Support</SelectItem>
                <SelectItem value="Collaboration Opportunity">Collaboration Opportunity</SelectItem>
                <SelectItem value="Product Feedback">Product Feedback</SelectItem>
                <SelectItem value="Technical Inquiry">Technical Inquiry</SelectItem>
                <SelectItem value="Partnership Inquiry">Partnership Inquiry</SelectItem>
                <SelectItem value="Demo Request">Demo Request</SelectItem>
              </SelectContent>
            </Select>

            <div className="relative">
              <Textarea
                placeholder="Add description"
                className="min-h-[150px] pl-10 pt-6 bg-white rounded-2xl border-gray-200 resize-none"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              <MessageSquare className="absolute left-3 top-6 text-gray-400 h-5 w-5" />
            </div>

            <Button
              type="submit"
              className="w-full py-6 bg-[#612A74] hover:bg-[#4e2260] text-white rounded-2xl text-lg font-semibold"
            >
              Submit
            </Button>
          </form>
        </div>

        <div className="flex-1 hidden lg:block">
          <img
            src="public/lovable-uploads/dac2bc02-d9c6-4fd4-9fe0-d0f94c969db6.png"
            alt="Contact visual"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>
      </div>
    </main>
  );
};

export default Contact;