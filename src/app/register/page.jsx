"use client";

import { postUser } from "@/actions/server/auth";
import SocialLogin from "@/components/SocialLogin/SocialLogin";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter} from "next/navigation";
import { useState } from "react";


export default function RegisterForm() {
  
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await postUser(form);

    if (res?.acknowledged) {
      // router.push("/login");
      const result = await signIn("credentials", {email:form.email, password: form.password, callbackUrl:callbackUrl})
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-semibold text-center mb-6">
          Create Your Account
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full border rounded-md p-3 mb-3"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          className="w-full border rounded-md p-3 mb-3"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border rounded-md p-3 mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition mb-5"
        >
          Create Account
        </button>

        <SocialLogin />

        <p className="text-center text-sm mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
