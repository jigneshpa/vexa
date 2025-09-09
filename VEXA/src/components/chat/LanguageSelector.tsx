// LanguageSelector.tsx
import React from "react";

// Define the prop type for the LanguageSelector component
interface LanguageSelectorProps {
  onLanguageChange: (language: string) => void; // Callback function to notify parent about language change
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageChange }) => {
  const languages = ["en", "es", "fr", "de"]; // Example languages

  return (
    <select
      className="px-4 py-2 rounded-full border border-gray-300"
      onChange={(e) => {
        const language = e.target.value;
        console.log("Selected Language: ", language); // Debugging: log selected language
        onLanguageChange(language); // Trigger parent callback to update language
      }}
    >
      {languages.map((language) => (
        <option key={language} value={language}>
          {language.toUpperCase()}
        </option>
      ))}
    </select>
  );
};
