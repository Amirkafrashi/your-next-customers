"use client";

import { useState } from "react";
import Link from "next/link";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  return (
    <AuthLayout title="Reset your password" subtitle="We'll send you a reset link">
      {sent ? (
        <div className="text-center">
          <p className="text-slate-600">If an account exists for {email}, you&apos;ll receive a reset link shortly.</p>
          <Button variant="outline" className="mt-6" asChild>
            <Link href="/login">Back to login</Link>
          </Button>
        </div>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" required />
          </div>
          <Button variant="premium" className="w-full">Send reset link</Button>
        </form>
      )}
    </AuthLayout>
  );
}
