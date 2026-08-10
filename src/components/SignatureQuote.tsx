import React from 'react';

export const SignatureQuote: React.FC = () => {
  return (
    <section
      id="signature-quote-section"
      className="w-full bg-black py-32 md:py-44 px-6 border-t border-[#262626] flex items-center justify-center text-center overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <blockquote className="font-script text-white text-5xl md:text-8xl lg:text-9xl leading-tight select-none drop-shadow-[0_10px_30px_rgba(255,255,255,0.06)]">
          "If comparable, it is no longer Jeski."
        </blockquote>
      </div>
    </section>
  );
};
