import Logo from '@/components/layouts/Logo';
import React from 'react';

const loading = () => {
    return (
         <div className='flex flex-col min-h-screen justify-center gap-5'>
           <h2 className='text-5xl font-bold animate-ping'>loading</h2>
           <Logo></Logo>
        </div>
    );
};

export default loading;