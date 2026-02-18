import React from 'react';

interface StrategyBoxProps {
  title: string;
  children: React.ReactNode;
}

const StrategyBox: React.FC<StrategyBoxProps> = ({ title, children }) => {
  return (
   <div className="relative w-full max-w-[750px] mb-10 mt-6 break-inside-avoid">
      
      {/* Background Layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0bbcd6] to-[#0a8ecf] rounded-[18px] translate-x-2 translate-y-2 z-0"></div>
      
      {/* Front Layer */}
      <div className="relative bg-gradient-to-b from-white to-[#f3f6f8] rounded-[18px] pt-3 px-8 pb-4 shadow-xl border border-gray-400 z-10">
        
        {/* Diamond Decoration */}
        <div className="absolute -right-5 top-1/2 w-10 h-10 bg-gradient-to-b from-[#1cc3e8] to-[#0a8ecf] transform -translate-y-1/2 rotate-45 rounded-lg shadow-lg z-20 border-2 border-white"></div>
        
        <h4 className="text-corp-dark font-extrabold text-sm uppercase mb-3 border-b border-gray-200 pb-1 inline-block">
          {title}
        </h4>
        
        <div className="text-[11px] font-medium text-gray-700 leading-snug text-justify pr-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default StrategyBox;
