import React, { useState } from 'react';

export default function App() {
  const [input, setInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const SECRET = "1234";

  const handleCheck = (val) => {
    if (val === SECRET) {
      setUnlocked(true);
    }
    setInput(val);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-all duration-700 ${unlocked ? 'bg-green-500' : 'bg-slate-900'}`}>
      <div className="bg-white p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] text-center w-80">
        <div className="text-6xl mb-4">{unlocked ? "🔓" : "🔒"}</div>
        <h2 className="text-xl font-bold mb-6 text-gray-800">
          {unlocked ? "Xush kelibsiz!" : "Kod kiriting"}
        </h2>
        
        {!unlocked ? (
          <input
            type="password"
            maxLength="4"
            value={input}
            onChange={(e) => handleCheck(e.target.value)}
            className="w-full text-center text-3xl tracking-[15px] font-mono border-b-4 border-slate-200 outline-none focus:border-indigo-500 transition-all"
            placeholder="****"
          />
        ) : (
          <button 
            onClick={() => {setUnlocked(false); setInput("");}}
            className="bg-slate-800 text-white px-6 py-2 rounded-full hover:bg-slate-700"
          >
            Qulflash
          </button>
        )}
        
        <p className="mt-6 text-[10px] text-gray-400 uppercase tracking-widest">
          Hint: 1234
        </p>
      </div>
    </div>
  );
}