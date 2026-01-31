
"use client";

import SocialLogin from "@/components/SocialLogin/SocialLogin";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react"
import Swal from "sweetalert2";
import { useRouter, useSearchParams } from "next/navigation";


export default function LoginForm() {
  const params = useSearchParams();

  const callbackUrl = params.get("callbackUrl") || "/";

  // const router = useRouter();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result  = await signIn("credentials",{ 
      email: form.email, 
      password: form.password, 
      redirect: false,
      callbackUrl,
    });
console.log(result);
if(!result.ok){
  Swal.fire("error", "Email password not matched", "error")
}
// else{
//   Swal.fire("success", "Welcome to kidzz Hub", "success")
//   router.push("/")
// }

Swal.fire({
  icon: "success",
  title: "Welcome to Kidzz Hub",
  showConfirmButton: true,
}).then(() => {
  // router.push("/");
});


    console.log(form);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-xl shadow-lg p-8"
      >
        <h2 className="text-3xl font-semibold text-center mb-6">
          Welcome Back 👋
        </h2>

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
          className="w-full border rounded-md p-3 mb-2"
          required
        />

        <Link
          href="/auth/forgot-password"
          className="text-sm text-blue-600 block text-right mb-4"
        >
          Forgot password?
        </Link>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition mb-5"
        >
          Login
        </button>

        <SocialLogin />

        <p className="text-center text-sm mt-6">
          New here?{" "}
          <Link href="/register" className="text-blue-600 font-medium">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
