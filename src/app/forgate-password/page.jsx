"use client";

export default function ForgotPassword() {
  return (
    <div className="bg-white p-6 w-96 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Reset Password</h2>
      <input
        type="email"
        placeholder="Enter your email"
        className="w-full border p-2 mb-3"
      />
      <button className="w-full bg-black text-white p-2 rounded">
        Send Reset Link
      </button>
    </div>
  );
}
