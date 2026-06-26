"use client";
import React from "react";

export function BackgroundBeamsDemo({ title }) {
  return (
    <div className="min-h-screen w-full bg-slate-50 relative flex flex-col items-center justify-center antialiased dotted-pattern">
      <div className="max-w-2xl mx-auto p-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-blue-900 tracking-tight leading-tight">
          Join the waitlist for {title}
        </h1>
        <p className="text-slate-500 max-w-lg mx-auto my-4 text-sm leading-relaxed">
          Vihari team is currently formulating detailed match analysis
          schedules, community predictions modules, and live video dialogues.
          Register below to secure immediate updates.
        </p>
        <div className="flex gap-2 max-w-md mx-auto">
          <input
            type="email"
            placeholder="name@example.com"
            className="h-12 pl-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 w-full bg-white placeholder:text-slate-400 text-slate-800"
          />
          <button
            onClick={() => alert("Successfully added to waitlist!")}
            className="bg-blue-900 text-white px-6 rounded-xl hover:bg-blue-950 font-semibold"
          >
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
}
