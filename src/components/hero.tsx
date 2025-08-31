import React from 'react'
import GymTrainer from "public/gymTrainer.jpg"
import Image from 'next/image'

const HeroPage = () => {
    return (
        <div className='relative h-screen'>
            <div className='absolute inset-0 -z-10'>
                <Image
                    src={GymTrainer}
                    fill
                    alt='Boy'
                    style={{ objectFit: 'cover' }}
                />
                <div className='absolute inset-0 gradient-to-r from-slate-800'></div>
            </div>
            <div className='flex items-center justify-center pt-64 text-white'>
                <h1 className='font-bold text-6xl '>Professional Gym Trainer</h1>
            </div>

        </div>
    )
}

export default HeroPage