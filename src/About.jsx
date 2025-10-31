import React from 'react'

const About = () => {
  return (
    <> 
     <div className='bg-gray-100 h-[1000px]   bg-cover bg-center flex flex-1 flex-col items-center text-center'>
      <h1 className='text-black font-bold text-4xl mb-7 mt-28'>ABOUT ME</h1>
      <div className='w-7 rounded-md border-b-4 border-violet-800 mb-6'></div>
      <h2 className=' text-xl mb-20'>Here you will find more information about me, what I do, and my current skills mostly in terms <br></br>of programming and technology</h2>
      <div className='flex'>
       <div className='w-[1200px] mr-[100px]'> <h1 className='text-3xl font-bold  mb-11 text-left'>Get to know me!</h1>
        <p className='text-left text-lg mb-11 text-gray-500 leading-relaxed'>I'm a <strong>Frontend Focused Web Developer </strong>building and managing the<br></br>Front-end of Websites and Web Applications that leads to the success of<br></br>the overall product. Check out some of my work in the <strong>Projects</strong> section.<br></br><br></br>
        I also like sharing content related to the stuff that I have learned over the<br></br> years in <strong>Web Development</strong> so it can help other people of the Dev<br></br>Community. Feel free to Connect or Follow me on my <a href="#" className="text-violet-600 font-bold underline">LinkedIn</a> and{' '}
        <br></br> <a href="#" className="text-violet-600 font-bold underline">Instagram </a>
         where I post useful content related to Web Development and<br></br>Programming<br></br><br></br>
        I'm open to <strong>Job </strong>opportunities where I can contribute, learn and grow. If <br></br>you have a good opportunity that matches my skills and experience then <br></br>don't hesitate to <strong>contact</strong> me.<br></br></p>
        <button className="bg-violet-600 text-white px-20 py-3 rounded  transition-colors duration-300 font-bold text-lg mr-[600px]">
        CONTACT
        </button>
        </div>
        <div className='w-1/2 relative'>
          <div className='absolute left-[-250px]'>
            <h1 className='font-bold text-3xl mb-11 ml-[-480px]'>My Skills</h1>
            <div className='flex flex-wrap gap-4'>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm">HTML</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">CSS</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">JavaScript</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">React</button>
              <div className='w-full'></div>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">PHP</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">Bootstrap</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">Tailwind</button>
              <button className="bg-gray-200 text-black px-4 py-3 rounded  transition-colors duration-300 font-bold text-sm ">Github</button>
              
            </div>
          </div>
        </div>

      </div>
     </div>
  </>
  )
}

export default About