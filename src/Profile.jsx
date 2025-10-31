import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";
import { FaBookOpen } from "react-icons/fa";

const Profile = () => {
  return (
    <><div className='flex gap-4 p-8'>
        <img className='w-12 h-12 rounded-full ' src='https://images.unsplash.com/photo-1464863979621-258859e62245?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZmVtYWxlJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000'></img>
        <div className='flex justify-between items-center w-full'>
            <h1 className='text-2xl font-bold pl-3'>KEERTHANA K V</h1>
            <nav className='flex gap-16 pr-20'>
                <a href='#profile' className='text-black hover:text-violet-800 font-bold'>HOME</a>
                <a href='#ABOUT' className='text-black hover:text-violet-800 font-bold'>ABOUT</a>
                <a href='#projects' className='text-black hover:text-violet-800 font-bold'>PROJECTS</a>
                <a href='#contact' className='text-black hover:text-violet-800 font-bold'>CONTACT</a>
            </nav>
        </div>  
  </div>
  <div className="h-[650px] bg-cover bg-center"style={{backgroundImage: "url('https://media.istockphoto.com/id/1365832376/vector/abstract-white-and-gray-triangular-mosaic-texture-pattern-background.jpg?s=612x612&w=0&k=20&c=htvAaG1_f7wlmtAdaxU4Gc39qYGW-K0yCU07v2ETLgk=')"}}>
   <div className="flex h-full items-center justify-center ">
    <div className="flex flex-col shadow-2xl w-16">
      <div className="p-3 rounded hover:bg-violet-200 transition-colors duration-300">
        <FaLinkedin className="w-8 h-8 text-black" />
      </div>
      <div className="p-3 rounded hover:bg-violet-200 transition-colors duration-300">
        <FaTwitter className="w-8 h-8 text-black" />
      </div>
      <div className="p-3 rounded hover:bg-violet-200 transition-colors duration-300">
        <FaYoutube className="w-8 h-8 text-black" />
      </div>
      <div className="p-3 rounded hover:bg-violet-200 transition-colors duration-300">
        <IoLogoGithub className="w-8 h-8 text-black" />
      </div>
      <div className="p-3 rounded  hover:bg-violet-200 transition-colors duration-300">
        <FaBookOpen className="w-8 h-8 text-black" />
      </div>
    </div>


    <div className="flex flex-1 flex-col items-center text-center ml-12">
      <h2 className="text-black text-7xl font-bold mb-12">
        HEY, I'M KEERTHANA K V
      </h2>
      <h2 className="text-black font-semibold text-xl max-w-3xl">
        A Result-Oriented Web Developer building and managing Websites and Web Applications that lead to the success of the overall product
      </h2>
      <div className='pt-12'>
       <button className="bg-violet-600 text-white px-20 py-3 rounded  transition-colors duration-300 font-bold text-xl ">
    PROJECTS
  </button>
  </div>

    </div>
  </div>
</div>

    {/* <div className='flex flex-col gap-6'>
      <FaLinkedin className='w-6 h-6 hover:text-violet-800'/>
      <FaTwitter className='w-6 h-6  hover:text-violet-800'/>
      <FaYoutube className='w-6 h-6  hover:text-violet-800'/>
      <IoLogoGithub className='w-6 h-6  hover:text-violet-800'/>
      <FaBookOpen className='w-6 h-6  hover:text-violet-800'/>
    </div> */}

</>
  )
}

export default Profile