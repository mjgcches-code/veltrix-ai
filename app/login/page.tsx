"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";
import { AuthShell, Field } from "./AuthComponents";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    const db = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await db.auth.signInWithPassword({
      email,
      password,
    });

    setBusy(false);

    if (error) setError(error.message);
    else router.push("/dashboard");
  }

  return (
    <AuthShell
      title="Qué bueno verte de nuevo"
      subtitle="Inicia sesión en tu espacio VELTRIX."
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Correo electrónico" value={email} onChange={setEmail} type="email" />
        <Field label="Contraseña" value={password} onChange={setPassword} type="password" />
        {error && <p className="text-sm text-rose-300">{error}</p>}
        <button disabled={busy} className="btn-primary w-full rounded-xl py-3 font-semibold">
          {busy ? "Entrando..." : "Iniciar sesión"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        ¿No tienes cuenta?{" "}
        <Link className="text-violet-300" href="/register">
          Regístrate
        </Link>
      </p>
    </AuthShell>
  );
}