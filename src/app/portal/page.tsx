"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { User, ShieldAlert, KeyRound, Sparkles } from "lucide-react";

export default function PortalLoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"student" | "faculty" | "admin">("student");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Clear old session
    localStorage.removeItem("vels_user");
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Login failed");
        setLoading(false);
        return;
      }

      if (data.success) {
        // Save user details
        localStorage.setItem("vels_user", JSON.stringify(data.user));

        // Redirect based on role
        if (data.user.role === "admin") {
          router.push("/portal/admin");
        } else if (data.user.role === "faculty") {
          router.push("/portal/faculty");
        } else {
          router.push("/portal/student");
        }
      }
    } catch (err) {
      setError("Unable to connect to the authentication server.");
      setLoading(false);
    }
  };

  const getPlaceholderUsername = () => {
    if (role === "student") return "Student Username (e.g. student)";
    if (role === "faculty") return "Faculty Username (e.g. faculty)";
    return "Admin Username (e.g. admin)";
  };

  return (
    <div className="bg-[#F7FAFC] min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-vels-blue/10 shadow-premium relative">
        <div className="absolute right-6 top-6 w-12 h-12 bg-vels-gold/5 rounded-full flex items-center justify-center text-vels-gold">
          <Sparkles size={20} />
        </div>
        
        {/* Title */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-vels-blue text-vels-gold flex items-center justify-center font-bold text-lg mx-auto mb-3">
            V
          </div>
          <h2 className="text-2xl font-bold text-vels-blue font-serif">Vels University Portals</h2>
          <p className="text-xs text-vels-slate mt-1.5">Sign in to your designated academic dashboard</p>
        </div>

        {/* Role tabs */}
        <div className="grid grid-cols-3 gap-1 bg-vels-blue/5 p-1 rounded-xl mb-6">
          {(["student", "faculty", "admin"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => { setRole(r); setError(null); }}
              className={`py-2 rounded-lg text-xs font-bold capitalize transition-all ${
                role === r 
                  ? "bg-vels-blue text-white shadow-sm" 
                  : "text-vels-blue hover:bg-vels-blue/5"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Error message */}
        {error && (
          <div className="flex gap-2 items-start text-xs text-vels-crimson bg-red-50 border border-red-100 p-3 rounded-xl mb-4">
            <ShieldAlert size={16} className="shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Login form */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Username</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder={getPlaceholderUsername()}
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full text-xs border border-vels-blue/15 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-vels-gold"
              />
              <User className="absolute left-3 top-3 text-vels-slate" size={14} />
            </div>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-vels-slate block mb-1">Password</label>
            <div className="relative">
              <input 
                type="password" 
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full text-xs border border-vels-blue/15 rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-vels-gold"
              />
              <KeyRound className="absolute left-3 top-3 text-vels-slate" size={14} />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="bg-vels-blue hover:bg-vels-navy text-white text-xs font-bold py-3 rounded-xl mt-4 transition-colors disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Sign In"}
          </button>
        </form>

        {/* Help Tip */}
        <div className="mt-6 pt-6 border-t border-vels-blue/5 text-[10px] text-vels-slate text-center">
          <p className="font-semibold text-vels-blue">Demo Login Credentials:</p>
          <p className="mt-1">Student: <strong className="font-mono">student</strong> / <strong className="font-mono">student123</strong></p>
          <p className="mt-0.5">Faculty: <strong className="font-mono">faculty</strong> / <strong className="font-mono">faculty123</strong></p>
          <p className="mt-0.5">Admin: <strong className="font-mono">admin</strong> / <strong className="font-mono">admin123</strong></p>
        </div>

      </div>
    </div>
  );
}
