"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";
import { AuthShell, Field } from "@/app/login/AuthComponents";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function submit(e: FormEvent) {
    e.preventDefault();

    const db = createBrowserClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await db.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${location.origin}/dashboard`,
      },
    });

    if (error) setError(error.message);
    else router.push("/login?registered=1");
  }

  return (
    <AuthShell
      title="Crea tu cuenta"
      subtitle="Empieza a explorar el poder de VELTRIX AI."
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Nombre" value={name} onChange={setName} />
        <Field label="Correo electrónico" type="email" value={email} onChange={setEmail} />
        <Field label="Contraseña (mínimo 8 caracteres)" type="password" value={password} onChange={setPassword} />
        {error && <p className="text-sm text-rose-300">{error}</p>}
        <button className="btn-primary w-full rounded-xl py-3 font-semibold">
          Crear cuenta gratis
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-400">
        ¿Ya tienes cuenta?{" "}
        <Link className="text-violet-300" href="/login">
          Inicia sesión
        </Link>
      </p>
    </AuthShell>
  );
}