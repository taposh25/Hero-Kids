

// "use client";

// import Link from "next/link";
// import SocialLogin from "../SocialLogin/SocialLogin";
// import { useState } from "react";

// export default function AuthForm({ type }) {
//   const isLogin = type === "login";

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 ">
//       <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-8 mt-10 mb-10">
//         <h2 className="text-3xl font-semibold text-center mb-6">
//           {isLogin ? "Welcome Back 👋" : "Create Your Account"}
//         </h2>

//         {/* Name */}
//         {!isLogin && (
//           <input
//             type="text"
//             placeholder="Full Name"
//             className="w-full border border-gray-300 rounded-md p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-black"
//           />
//         )}

//         {/* Email */}
//         <input
//           type="email"
//           placeholder="Email Address"
//           className="w-full border border-gray-300 rounded-md p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-black"
//         />

//         {/* Password */}
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border border-gray-300 rounded-md p-3 mb-2 focus:outline-none focus:ring-2 focus:ring-black"
//         />

//         {/* Forgot password */}
//         {isLogin && (
//           <Link
//             href="/auth/forgot-password"
//             className="text-sm text-blue-600 hover:underline block mb-4 text-right"
//           >
//             Forgot password?
//           </Link>
//         )}

//         {/* Primary Button */}
//         <button className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 rounded-md transition duration-200 mb-4">
//           {isLogin ? "Login" : "Create Account"}
//         </button>

//         {/* Social Login */}
//         <SocialLogin />

//         {/* Switch Auth */}
//         <p className="text-center text-sm text-gray-600 mt-6">
//           {isLogin ? "New here?" : "Already have an account?"}{" "}
//           <Link
//             href={isLogin ? "/register" : "/login"}
//             className="text-blue-600 hover:underline font-medium"
//           >
//             {isLogin ? "Register" : "Login"}
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
