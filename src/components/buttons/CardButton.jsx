// "use client";

// import { usePathname, useRouter } from 'next/navigation';
// import React from 'react';

// const CardButton = ({product}) => {
//     const isLogin = false;
//     const router = useRouter();
//     const path = usePathname();

//     const add2Cart =()=>{
//         if(isLogin) alert(product._id);
//         else{
//             router.push(`/login?callbackUrl=${path}`);
//         }

//     }
//     return (
//         <div>
//              <button onClick={isLogin} className="btn btn-primary w-full mt-4">
//             Add to Cart
//           </button>
            
//         </div>
//     );
// };

// export default CardButton;




// "use client";

// import { usePathname, useRouter } from "next/navigation";

// const CardButton = ({ product }) => {
//   const isLogin = false; // পরে auth থেকে আসবে
//   const router = useRouter();
//   const path = usePathname();

//   const add2Cart = () => {
//     if (isLogin) {
//       alert(product._id);
//     } else {
//       router.push(`/login?callbackUrl=${path}`);
//     }
//   };

//   return (
//     <button
//       onClick={add2Cart}
//       className="btn btn-primary w-full mt-4"
//     >
//       Add to Cart
//     </button>
//   );
// };

// export default CardButton;



"use client";

import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const CardButton = ({ product }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const path = usePathname();

  const add2Cart = () => {
    if (session) {
      // এখানে cart logic যাবে
      alert(`Added to cart: ${product._id}`);
    } else {
      router.push(`/login?callbackUrl=${path}`);
    }
  };

  return (
    <button
      onClick={add2Cart}
      className="btn btn-primary w-full mt-4"
    >
      Add to Cart
    </button>
  );
};

export default CardButton;
