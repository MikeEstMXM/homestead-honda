"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        setError("Invalid password");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-sm p-8 bg-hh-dark border border-hh-gray-light rounded-lg">
        <h1 className="font-heading text-2xl font-bold text-white uppercase tracking-wider text-center mb-6">
          Admin Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-white mb-1">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2.5 bg-hh-gray border border-hh-gray-light rounded text-white placeholder-hh-gray-medium focus:outline-none focus:border-hh-green focus:ring-1 focus:ring-hh-green transition-colors"
              placeholder="Enter admin password"
            />
          </div>
          {error && <p className="text-sm text-hh-red">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-2.5 bg-hh-green text-black font-bold uppercase tracking-wider rounded transition-all hover:bg-hh-green-dim disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}
