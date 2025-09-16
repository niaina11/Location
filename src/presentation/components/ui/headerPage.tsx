// src/components/HeaderPage.tsx

import React from "react";

interface HeaderPageProps {
  title: string; // La prop pour le titre dynamique
}

export const HeaderPage: React.FC<HeaderPageProps> = ({ title }) => {
  return (
    // J'ai mis bg-white et shadow pour un look de header standard
    <div className="flex bg-white py-3 px-6 shadow-md border-b border-gray-200">
      <h1 className="flex-1 text-xl font-bold text-left text-gray-900">{title}</h1> {/* Affiche le titre dynamique */}
      <div className="flex flex-1 text-right font-medium items-center justify-end">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=32&h=32&fit=crop&crop=face"
          alt="User Avatar"
          className="size-8 rounded-full object-cover"
        />
        <p className="text-gray-700 mx-2 text-lg">Niaina</p>
      </div>
    </div>
  );
};