import React from 'react'
import frag from './img/frag.png'

const Projects = () => {
  return (
    <><div className='flex flex-1 flex-col items-center text-center'>
        <h1 className='text-black font-bold text-4xl mb-7 mt-28'>PROJECTS</h1>
        <div className='w-7 rounded-md border-b-4 border-violet-800 mb-6'></div>
        <h2 className=' text-xl mb-36'>Here you will find some of the personal and clients projects that I created with each project<br></br> containing its own case study</h2>
    </div>
    <div className='flex'>
        <img className='w-[800px] h-[400px]' src={frag}></img>
        <div>
          <h1 className='font-bold text-3xl ml-[100px] mt-[50px] mb-[30px]'>Fragranzia</h1>
          <h2 className='text-gray-500 leading-relaxed ml-[100px] text-lg mb-9'>Fragranzia is a modern fragrance website that showcases a <br></br>curated collection
          of perfumes and scents. It blends elegant<br></br> design with smooth functionality, allowing users to explore <br></br>different fragrances, learn their notes,  and discover the <br></br>perfect scent for every mood and occasion.</h2>
          <button className="bg-violet-600 text-white px-11 py-3 rounded  transition-colors duration-300 font-bold text-sm ml-[100px]">CASE STUDY</button>
        </div>
    </div>
    
    </>
  )
}

export default Projects