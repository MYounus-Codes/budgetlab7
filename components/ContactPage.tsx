import React from 'react';

export const ContactPage: React.FC = () => {
  return (
    <div className="w-full flex flex-col items-center justify-center pt-24 pb-32 px-4">
       <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-10 text-gray-900">
        Contact Us Below
      </h1>

      <form className="w-full max-w-2xl space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-col md:flex-row gap-4">
             <input 
                type="text" 
                placeholder="Name"
                className="flex-1 p-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-black focus:outline-none focus:ring-1 focus:ring-[#b794f4] focus:border-[#b794f4] transition"
             />
             <input 
                type="email" 
                placeholder="Email"
                className="flex-1 p-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-black focus:outline-none focus:ring-1 focus:ring-[#b794f4] focus:border-[#b794f4] transition"
             />
        </div>
        
        <input 
            type="text" 
            placeholder="Phone number"
            className="w-full p-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-black focus:outline-none focus:ring-1 focus:ring-[#b794f4] focus:border-[#b794f4] transition"
         />

        <textarea 
            placeholder="Comment"
            rows={5}
            className="w-full p-3 bg-white border border-gray-300 rounded-md text-gray-900 placeholder-black focus:outline-none focus:ring-1 focus:ring-[#b794f4] focus:border-[#b794f4] transition resize-none"
        ></textarea>

        <button 
            type="submit"
            className="w-full bg-[#b794f4] hover:bg-[#9f7aea] text-white font-bold py-3 rounded-md shadow-sm transition transform hover:-translate-y-0.5"
        >
            Send
        </button>
      </form>
    </div>
  );
};