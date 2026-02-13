import React, { useState } from "react";

const App = () => {
  const [expanded, setExpanded] = useState(false);

  const loremText = `Lorem ipsum dolor sit amet consectetur adipisicing elit. 
  Voluptatem eveniet facilis ex veritatis excepturi temporibus sequi beatae blanditiis neque, 
  tempore quae! Quod asperiores voluptatem, nam molestiae nulla, atque rerum officiis 
  quibusdam magni odio praesentium facere suscipit eius cumque dignissimos magnam reiciendis 
  accusantium corporis. Saepe labore inventore nobis, harum recusandae ipsum ducimus amet. 
  Deleniti neque molestiae unde inventore tenetur hic. Quas asperiores quisquam totam molestiae? 
  Accusantium nemo molestias ipsam incidunt commodi. Porro, voluptatum unde eius minus animi 
  quod ipsum pariatur corrupti eveniet aspernatur doloremque, ullam ipsam quisquam, voluptate 
  consequatur.`;

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center bg-fixed p-10">
      
      {/* THE GLASS CARD */}
      <div className="relative max-w-md rounded-3xl p-8 text-center bg-slate-900/30 backdrop-blur-2xl backdrop-saturate-150 border border-white/20 shadow-2xl">
        <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-md">
          Crystal Clear
        </h1>
        <p className="text-slate-100/80 leading-relaxed">
          {expanded ? loremText : `${loremText.substring(0, 200)}...`}
        </p>

        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-2 text-blue-300 hover:text-blue-400 font-semibold"
        >
          {expanded ? "See less" : "See more"}
        </button>
      </div>
    </div>
  );
};

export default App;