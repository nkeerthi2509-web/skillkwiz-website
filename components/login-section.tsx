"use client";
import { useState } from "react";
import { Play } from "lucide-react";

export default function LoginSection() {
  const [isSignUp, setIsSignUp] = useState(false);
  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Skill Assessment Library */}
          <div className="w-full md:w-1/2 p-8 flex items-center justify-center bg-[#f5faff]">
  <div className="text-center">
    <h2 className="text-3xl font-bold text-[#00418d] mb-4">
      Discover Your Skills
    </h2>
    <p className="text-gray-600 text-lg">
      Assess your skills, improve your knowledge,
      and unlock new career opportunities.
    </p>
    <div className="mt-8 text-6xl">🎓 💡 📚</div>
  </div>
</div>
          {/* Right side - Login Form */}        
<div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
  <div className="w-full">
    <h2 className="text-2xl font-bold text-white mb-2">
      {isSignUp ? "Create Your Account" : "Sign in to SkillKwiz"}
    </h2>

    <p className="text-white/80 mb-6">
      {isSignUp
        ? "Join SkillKwiz and explore your skills."
        : "Welcome back! Please sign in to continue."}
    </p>

    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        alert("Demo form only. Authentication is not connected.");
      }}
    >
      {isSignUp && (
        <input
          type="text"
          placeholder="Full Name"
          required
          className="w-full bg-gray-200 text-gray-800 p-3 rounded-md"
        />
      )}

      <input
        type="email"
        placeholder="Email"
        required
        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md"
      />

      <input
        type="password"
        placeholder="Password"
        required
        minLength={6}
        className="w-full bg-gray-200 text-gray-800 p-3 rounded-md"
      />

      {isSignUp && (
        <input
          type="password"
          placeholder="Confirm Password"
          required
          minLength={6}
          className="w-full bg-gray-200 text-gray-800 p-3 rounded-md"
        />
      )}

      {!isSignUp && (
        <div className="flex justify-between text-white text-sm">
          <label>
            <input type="checkbox" className="mr-2" />
            Remember me
          </label>
          <button type="button">Forgot Password?</button>
        </div>
      )}

      <button
        type="submit"
        className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium"
      >
        {isSignUp ? "Sign Up" : "Sign In"}
      </button>
    </form>

    <p className="text-center text-white mt-6">
      {isSignUp ? "Already have an account?" : "Don't have an account?"}
      <button
        type="button"
        onClick={() => setIsSignUp(!isSignUp)}
        className="ml-2 text-[#f6c648] font-semibold hover:underline"
      >
        {isSignUp ? "Sign In" : "Sign Up"}
      </button>
    </p>
   </div>
</div>
        </div>
      </div>
    </section>
  );
}
