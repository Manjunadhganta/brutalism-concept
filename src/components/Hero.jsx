import React from 'react'
import profile from "../assets/profile.svg"

const Hero = () => {
  return (
    <section className='h-screen w-full'>
        <h1 className='font-brutal font-extrabold text-[198px] -tracking-wider'>MANJUNADH GANTA</h1>
        <div className='border-3 border-black'></div>

        <div className='grid grid-cols-2'>
            <div className='max-w-5xl px-15 py-20'>
                {/* left */}
                    <div className='flex flex-col gap-y-8'>
                        <h2 className='text-5xl font-brutal font-semibold'>Brutalism World</h2>
                        <p className='max-w-xl font-brutal text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa eligendi atque doloribus voluptatem iusto. Velit nesciunt commodi autem tempora sequi eligendi nisi architecto odio consectetur quod. Porro quasi temporibus alias.</p>
                    </div>
                    <button className='mt-10 border-2 border-black px-6 py-3 uppercase hover:bg-black hover:text-white transition-all font-brutal font-medium'>Let's Start</button>
            </div>


            <div className='bg-slate-100 flex'>
                <div className='w-1.5 h-full bg-black'></div>
                <div className='flex justify-center items-center w-full'>
                    <img src={profile} alt="" className='w-100 h-100'/>
                </div>
            </div>

        </div>

    </section>
  )
}
export default Hero
