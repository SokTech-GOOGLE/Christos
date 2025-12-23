
import React from 'react';

interface ModuleContainerProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const ModuleContainer: React.FC<ModuleContainerProps> = ({ title, subtitle, children }) => {
  return (
    <div className="max-w-4xl mx-auto w-full p-4 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 font-serif mb-2">{title}</h2>
        {subtitle && <p className="text-gray-500">{subtitle}</p>}
        <div className="h-1 w-20 bg-purple-600 rounded-full mt-4"></div>
      </header>
      <div className="bg-white rounded-3xl shadow-xl shadow-purple-100/50 p-6 border border-gray-100 min-h-[500px]">
        {children}
      </div>
    </div>
  );
};
