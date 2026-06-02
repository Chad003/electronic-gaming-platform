"use client";

import { useState } from "react";

export default function RegisterPage() {
  const [phone, setPhone] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const fullPhone = `+63${phone}`;

    console.log({
      phone: fullPhone,
      username,
      password,
    });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-neutral-950 px-4">
      <div className="w-full max-w-md rounded-2xl border  bg-neutral-900 p-8 shadow-xl">
        <h1 className="mb-6 text-center text-3xl font-bold text-white">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-300">
              Phone Number
            </label>

            <div className="flex overflow-hidden rounded-lg border ">
              <div className="flex items-center bg-neutral-800 px-4 text-neutral-300">
                +63
              </div>

              <input
                type="tel"
                placeholder="9123456789"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                className="flex-1 bg-neutral-800 px-4 py-3 text-white outline-none placeholder:text-neutral-500"
                maxLength={10}
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-300">
              Username
            </label>

            <input
              type="text"
              placeholder="Choose a username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border  bg-neutral-800 px-4 py-3  outline-none transition focus:border-blue-500 placeholder:text-neutral-500"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-neutral-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border  bg-neutral-800 px-4 py-3 outline-none transition focus:border-blue-500 placeholder:text-neutral-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1b5629] py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            SIGNUP
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-neutral-400">
          Already have an account?{" "}
          <a
            href="/login"
            className="font-medium text-blue-400 hover:text-blue-300"
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
