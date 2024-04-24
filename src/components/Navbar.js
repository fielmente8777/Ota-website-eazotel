import Image from 'next/image';
import React from 'react'
import Logo from "../../public/EAZOTEL LOGO-09 1.svg"
import Link from 'next/link';

const Navbar = () => {
    return (
        <div className='maxwidth flex justify-between items-center w-full max-md:px-5'>
            <div className='h-[70px]'>
                <Image loading='lazy' src={Logo} alt='eazotel' className='h-[100%]' />
            </div>
            <Link href="/" className="flex items-center border border-[#FD5C01]  text-[#FD5C01] px-4 py-2 whitespace-nowrap rounded-md font-semibold">
                <img
                    loading="lazy"
                    src="https://cdn.builder.io/api/v1/image/assets/TEMP/39902acf7e91a83df87a202679d26a7efdce89f770db0e854880fc0b18ccfb82?"
                    className="shrink-0 w-6 aspect-square"
                />
                <p className='para'>  +91 9528295631</p>
            </Link>
        </div>
    )
}

export default Navbar;