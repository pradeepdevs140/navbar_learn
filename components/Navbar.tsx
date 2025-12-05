import Link from 'next/link'
import React from 'react'
import { IoIosArrowDown  } from 'react-icons/io';
import { FiMenu } from 'react-icons/fi';
import { AiOutlineClose } from 'react-icons/ai';
type NavItem ={
    label: string;
    link?: string;
    children?: NavItem [];
    iconsImage?:string;
}
const navItem : NavItem []=[
   
]

const Navbar = () => {
  return (
    <div>
      <nav className='mx-auto left-0 top-0 flex w-full max-w-7xl justify-between px-4 py-5 text-sm'>
        <section className='flex items-center gap-10'>
            {/* logo */}
            <h1>Navbar</h1>
            {/* nav items */}
            <MobileView />
            <div className='hidden md:flex  items-center gap-4 transition-all'>
                <Link href="" className='relative group px-2 py-3 transition-all' >
                <p className='flex cursor-pointer items-center gap-2 text-neutral-400 group-hover:text-black/90'>
                    <span>Features</span>
                <IoIosArrowDown className='rotate-180 transition-all group-hover:rotate-0 ' />
                </p>
                {/* dropdown items */}
                <div className='absolute right-0 top-10 hidden w-auto flex-col gap-1 rounded-lg 
                bg-white py-3 shadow-md transition-all group-hover:flex'>
                    <Link href="" className='px-4 py-2 text-sm text-neutral-500 hover:bg-gray-100 hover:text-black/90'>Feature 1</Link>
                    <Link href="" className='px-4 py-2 text-sm text-neutral-500 hover:bg-gray-100 hover:text-black/90'>Feature 2</Link>
                    <Link href="" className='px-4 py-2 text-sm text-neutral-500 hover:bg-gray-100 hover:text-black/90'>Feature 3</Link>

                </div>
                </Link>
            </div>
        </section>
        {/* right side data */}
        <section className =' items-center gap-6 hidden md:flex'>
            <button className='h-fit text-neutral-400 transition-all hover: text-black/90'>Login</button>
            <button className='h-fit rounded-xl border-2 border-neutral-400 px-4 py-2 text-neutral-400 transition-all hover: border-black/90'>
                Register
            </button>
        </section>
        <FiMenu  className='cursor-pointer text-4xl md:hidden  '/>
      </nav>

    </div>
  )
}
function MobileView(){
    return(
        <>
        <div className='fixed left-0 top-0 flex h-wull min-h-screen w-full justify-end bg-black/60 mg:hidden'>
            <div className='h-full w-[65%] bg-white px-4 py-4'>
                <section className="flex justify-end">
                    <AiOutlineClose className='cursor-pointer text-4xl '/>
                </section>
            </div>

        </div>
        </>
    )
}
export default Navbar
