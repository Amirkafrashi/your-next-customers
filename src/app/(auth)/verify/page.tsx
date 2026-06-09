"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/lib/auth-store";

export default function VerifyPage() {
  const router = useRouter();
  const { verifyCode, pendingVerification } = useAuthStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (verifyCode(code)) {
      router.push("/onboarding");
    } else {
      setError("Invalid code. Use 123456 for demo.");
    }
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={pendingVerification ? `We sent a code to ${pendingVerification}` : "Enter the verification code"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="code">Verification code</Label>
          <Input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="mt-1.5 text-center text-2xl tracking-widest"
            placeholder="000000"
            maxLength={6}
            required
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button variant="premium" className="w-full">Verify</Button>
      </form>
      <p className="mt-4 text-center text-xs text-slate-400">Demo code: 123456</p>
    </AuthLayout>
  );
}
