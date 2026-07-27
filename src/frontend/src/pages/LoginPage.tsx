import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useAgentLogin } from "../hooks/useQueries";

export function LoginPage() {
  const navigate = useNavigate();
  const [agentId, setAgentId] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const mutation = useAgentLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agentId.trim() || !password.trim()) {
      toast.error("Please enter both Agent ID and Password.");
      return;
    }
    try {
      const agent = await mutation.mutateAsync({
        agentId: agentId.trim(),
        password,
      });
      if (agent) {
        localStorage.setItem("pje_agent", JSON.stringify(agent));
        toast.success(`Welcome back, ${agent.name}!`);
        void navigate({ to: "/dashboard" });
      } else {
        toast.error(
          "Invalid Agent ID or Password. Please check your credentials.",
        );
      }
    } catch {
      toast.error("Login failed. Please try again or contact support.");
    }
  };

  return (
    <main className="min-h-screen bg-obsidian-mesh bg-noise flex items-center justify-center px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="/assets/generated/pje-logo-transparent.dim_300x300.png"
            alt="PJE Logo"
            className="w-16 h-16 object-contain mx-auto mb-3"
          />
          <div className="font-display font-black text-foreground text-xl">
            Pathak Ji Enterprises
          </div>
          <div className="font-mono-id text-gold text-[0.65rem] tracking-[0.18em] uppercase mt-0.5">
            Member Portal
          </div>
        </div>

        {/* Card */}
        <div
          data-ocid="login.card"
          className="bg-obsidian-card border border-gold/15 rounded-2xl p-8 shadow-obsidian-lg"
        >
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gold/12 border border-gold/20 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-gold" />
            </div>
            <div>
              <h1 className="font-display font-bold text-foreground text-lg leading-tight">
                Agent Sign In
              </h1>
              <p className="text-xs text-muted-foreground">
                Secure access for verified partners
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Agent ID */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="agent-id"
                className="text-xs text-muted-foreground font-medium"
              >
                Agent ID
              </Label>
              <Input
                id="agent-id"
                data-ocid="login.agent_id.input"
                placeholder="e.g. PJE-001"
                value={agentId}
                onChange={(e) => setAgentId(e.target.value)}
                autoComplete="username"
                className="input-dark font-mono-id tracking-widest"
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <Label
                htmlFor="login-pw"
                className="text-xs text-muted-foreground font-medium"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="login-pw"
                  data-ocid="login.password.input"
                  type={showPw ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  className="input-dark pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {mutation.isError && (
              <p
                data-ocid="login.error_state"
                className="text-destructive text-xs text-center bg-destructive/10 rounded-lg px-3 py-2"
              >
                Authentication failed. Check your credentials or contact admin.
              </p>
            )}

            <button
              type="submit"
              disabled={mutation.isPending}
              data-ocid="login.submit_button"
              className="btn-gold flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold tracking-wide w-full mt-1 disabled:opacity-60"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                "Sign In to Portal"
              )}
            </button>
          </form>

          {/* Hint */}
          <p className="text-xs text-muted-foreground/60 text-center mt-4">
            Access is restricted to verified PJE agents only.
            <br />
            Contact{" "}
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              support
            </a>{" "}
            to request access.
          </p>
        </div>
      </motion.div>
    </main>
  );
}
