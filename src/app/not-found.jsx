import Link from 'next/link';
import React from 'react';
import { MdError } from "react-icons/md";
const Error404 = () => {
    return (
        <div className='flex flex-col min-h-screen justify-center items-center gap-5'>
            <MdError size={100} className='text-primary'/>
            <h2 className='text-4xl font-bold'>Page Not Fount</h2>
           <Link href={"/"}>
            <button className='btn'>Go To Home</button>
           </Link>
        </div>
    );
};

export default Error404;