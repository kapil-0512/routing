import React from 'react'
import Link from 'next/link'

const NavbarPage = () => {
    return (
        <div className='absolute z-10 text-white w-full'>
            <nav className="container flex items-center justify-between mx-auto h-14">
                <Link href='/' > <h1 className="font-bold text-xl">Home</h1></Link>
                <div className="flex gap-2">
                   <Link href='/performance'> <h1>Performance</h1></Link>
                   <Link href='/reliability'> <h1>Reliability</h1></Link>

                </div>
            </nav>
        </div>
    )
}

export default NavbarPage