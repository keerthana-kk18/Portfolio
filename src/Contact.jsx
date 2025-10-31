import React from 'react'
import { FaLinkedinIn } from "react-icons/fa";

const Contact = () => {
  return (
   <><div className="h-[1100px] bg-cover bg-center"style={{backgroundImage: "url('https://media.istockphoto.com/id/1365832376/vector/abstract-white-and-gray-triangular-mosaic-texture-pattern-background.jpg?s=612x612&w=0&k=20&c=htvAaG1_f7wlmtAdaxU4Gc39qYGW-K0yCU07v2ETLgk=')"}}>
        <div className='flex flex-1 flex-col items-center text-center'>
            <h1 className='text-black font-bold text-4xl mb-7 mt-28'>CONTACT</h1>
            <div className='w-7 rounded-md border-b-4 border-violet-800 mb-6'></div>
            <h2 className=' text-xl mb-20'>Feel free to Contact me by submitting the form below and I will get back to you as soon as<br></br>possible</h2>
        </div>
        <div className='items-center'>
            <form className="max-w-[800px] mx-auto p-6 bg-white rounded-lg shadow-2xl">
                <h2 className="text-sm font-bold mb-2 leading-relaxed text-gray-500">Name</h2>
                <input type="text" id="name" className="w-full h-[60px] px-4 py-2 rounded bg-gray-100 mb-11 border border-gray-100 hover:border-gray-100 focus:border-violet-500"placeholder="Enter Your Name"/>
                <h2 className="text-sm font-bold mb-2 leading-relaxed text-gray-500">Email</h2>
                <input type="text" id="name" className="w-full h-[60px] px-4 py-2 rounded bg-gray-100 mb-11 border border-gray-100 hover:border-gray-100 focus:border-violet-500"placeholder="Enter Your Email"/>
                <h2 className="text-sm font-bold mb-2 leading-relaxed text-gray-500">Message</h2>
                <textarea id="message" className="w-full h-[250px] px-4 pt-4 rounded bg-gray-100 text-sm mb-11 border border-gray-100 hover:border-gray-100 focus:border-violet-500 resize-none" placeholder="Enter Your Message"/>
                <button className="bg-violet-600 text-white px-20 py-3 rounded  transition-colors duration-300 font-bold text-sm ml-[530px] ">SUBMIT</button>
            </form>
        </div>
     </div>
     <div className="bg-black relative">
  <div className="ml-[150px]">
    
    <div className="max-w-[700px]">
      <h1 className="font-bold text-white text-2xl mb-7">KEERTHANA KV</h1>
      <h2 className="text-white">
        A Frontend focused Web Developer building the Frontend of Websites and <br />
        Web Applications that leads to the success of the overall product
      </h2>
    </div>

   
    <div className="ml-[-20px]">
      <h1 className="font-bold text-white text-2xl mb-7">SOCIAL</h1>
      <FaLinkedinIn className="text-white text-2xl" />
    </div>
  </div>
  <div className="w-full h-[1px] bg-white my-24"></div>
</div>


     
   </>
  )
}

export default Contact