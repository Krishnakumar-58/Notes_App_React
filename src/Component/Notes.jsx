import React from 'react'

const Notes = () => {
  return (
    <div className='h-screen bg-black text-white'>
        <form className='flex p-10 justify-between items-start '>
           <div className='flex w-1/2 gap-4 items-start flex-col'>
             <input 
            type="text" 
            placeholder='Enter Notes Heading..'
            className='px-5 py-2 w-full border-2 rounded' />

            <input 
            type="text" 
            placeholder='Write Details..' 
            className='border-2 w-full rounded h-20 px-5 py-2'
            />

            <button className='bg-white w-full text-black px-5 py-2 rounded'>Add Note</button>

           </div>
            {/* <img className='h-100' src="https://www.pngall.com/wp-content/uploads/5/Sticky-Note-PNG-Picture.png" alt="" /> */}
        </form>
    </div>
  )
}

export default Notes