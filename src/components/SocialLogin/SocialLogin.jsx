"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Swal from "sweetalert2";

export default function SocialLogin() {

  const params = useSearchParams();
  // console.log(params.get("callbackUrl") || "/")
  const callbackUrl = params.get("callbackUrl") || "/";

  const handleSignIn = async ()=>{
    const result = await signIn("google", {
      redirect: false, 
    callbackUrl:"?"
  });
  console.log(result);
    if(result.ok){
      Swal.fire("success", "Welcome", "success");
    
    }
    else{
      Swal.fire("error", "Sorry", "error");
    }
    console.log(result);
  };
  return (
    <div className="space-y-2">
      <button onClick={handleSignIn} className="w-full border p-2 rounded btn btn-primary">
        Sign in with Google
      </button>
      {/* <button className="w-full border p-2 rounded">
        Sign in with GitHub
      </button> */}
    </div>
  );
}
