// // "use client"

// // import { signOut, useSession } from 'next-auth/react';
// // import Link from 'next/link';
// // import React from 'react';

// // const AuthButtons = () => {
// //     const session = useSession();
// //     return (
// //         <div>
// //             {
// //                 session.status=="authenticated" ? <>
// //                 <button onClick={()=> signOut()} className='btn btn-primary'>Logout</button>
// //                 </> : <>
// //                 <Link href={"/login"} className='btn btn-outline btn-primary'>Login</Link>
// //                 </>
// //             }
// //         </div>
// //     );
// // };

// // export default AuthButtons;




// "use client";

// import { signOut, useSession } from "next-auth/react";
// import Link from "next/link";



// const AuthButtons = () => {
//   const { data: session, status } = useSession();

//   return (
//     <div>
//       {status === "authenticated" ? (
//         <button
//           onClick={() => signOut()}
//           className="btn btn-primary"
//         >
//           Logout
//         </button>
//       ) : (
//         <Link
//           href="/login"
//           className="btn btn-outline btn-primary"
//         >
//           Login
//         </Link>
//       )}
//     </div>
//   );
// };

// export default AuthButtons;


"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

const AuthButtons = () => {
  const { status } = useSession();
 console.log({status})
  return (
    <div>
      {status === "authenticated" ? (
        <button
          onClick={() => signOut()({ callbackUrl: "/" })}
          className="btn btn-primary"
        >
          Logout
        </button>
      ) : (
        <Link href="/login" className="btn btn-outline btn-primary">
          Login
        </Link>
      )}
    </div>
  );
};

export default AuthButtons;
