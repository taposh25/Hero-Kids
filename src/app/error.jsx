"use client"

import Link from 'next/link';
import React from 'react';
import { MdError } from 'react-icons/md';

const error = () => {
    return (
        <div>
             <MdError size={100} className='text-primary'/>
            <h2 className='text-4xl font-bold'>Page Not Fount</h2>
           <Link href={"/"}>
            <button className='btn'>Something went Wrong</button>
           </Link>
        </div>
    );
};

export default error;