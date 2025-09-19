import React from 'react'

const About = () => {
  return (
    <div className="h-full w-full bg-gradient-to-b from-amber-50 to-neutral-100" id='About'>
     <div className='flex flex-col md:flex-col lg:justify-between lg:flex-row px-10 pt-20 gap-20'>
      <img src="https://images.unsplash.com/photo-1669904126537-0e596eaf8552?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjI2fHxhcHAlMjBiYWNrZ3JvdW5kfGVufDB8fDB8fHww" alt=""
      className='lg:w-96 md:w-full' />
      <div className='flex flex-col pt-14 space-y-12'>
       <h2 className='text-7xl text-orange-500 font-bold max-w-3/3'>Better food for
       more people</h2>
       <p className='text-lg text-gray-500 max-w-80 '>
        For over a decade, we’ve enabled our customers to discover new tastes, delivered right to their doorstep
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Tempore dolor quam velit harum at nemo deleniti ut. 
        Ab magnam quaerat labore, optio hic et, quo, eaque esse veritatis cumque ullam!</p>
      </div>
    </div>
         <div className='mt-20 flex flex-col h-80 gap-5 md:flex-col md:ml-14 md:h-4/4 lg:justify-around lg:flex-row items-center md:w-3/4 shadow-2xl shadow-gray-400 lg:h-24 rounded-4xl lg:ml-36'>
        <div className='flex space-x-7 items-center'>
          <div>
              <h2 className='text-3xl text-gray-700 font-bold'>3,00,000+</h2>
             <span className='text-lg text-gray-500 font-medium'>restaurants</span>
          </div>
            <img src="https://b.zmtcdn.com/data/o2_assets/d19ec60986487a77bcb026e5efc3325f1742908200.png" 
            alt="" className='h-12' />
        </div>
        <hr className='border w-1/3 lg:h-10 lg:w-0'></hr>
        <div className='flex space-x-7 items-center'>
          <div>
            <h2 className='text-3xl text-gray-700 font-bold'>800+</h2>
            <span className='text-lg text-gray-500 font-medium'>cities</span>
          </div>
             <img src="https://b.zmtcdn.com/data/o2_assets/e7533c4081d6140da37b9f430cb7b8051743006192.png"
              alt="" className='h-12' />
        </div>
        <hr className='border w-1/3 lg:h-10 lg:w-0'></hr>
        <div className='flex space-x-7 items-center'>
          <div>
            <h2 className='text-3xl text-gray-700 font-bold'>3 billion+</h2>
             <span className='text-lg text-gray-500 font-medium'>orders delivered</span> 
          </div>
             <img src="https://b.zmtcdn.com/data/o2_assets/713443cc5944ce4284d7e49e75e2aacf1742466222.png" 
             alt="" className='h-12'/>
        </div>
      </div>
  </div>
  )
}

export default About