import React, {useState} from 'react'

const Notes = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    
    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask)

    // console.log(title,details);
    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  return (
    <div className=' lg:flex h-screen bg-black text-white p-10'>
      <h1>Developed By Krishna </h1>
        <form onSubmit={(e)=> {submitHandler(e)}} className='flex lg:w-1/2 items-start flex-col px-6 gap-4'>
            
            <h1 className='text-3xl font-bold'>Add Notes-</h1>
             {/* first input title */}
             <input 
            type="text" 
            placeholder='Enter Notes Heading..'
            className='px-5 py-2 w-full border-2 rounded'
            value={title} 
            onChange={(e)=>{
              setTitle(e.target.value)
            }} />

            {/* Detail input */}
            <textarea 
            type="text" 
            placeholder='Write Details..' 
            className='border-2 w-full items-start rounded h-32 flex-row outline-none px-5 py-2'
            value={details}
            onChange={(e)=>{
              setDetails(e.target.value)
            }}
            />

            <button className='bg-white w-full active:bg-amber-600 text-black px-5 py-2 rounded'>Add Note</button>

            {/* <img className='h-100' src="https://www.pngall.com/wp-content/uploads/5/Sticky-Note-PNG-Picture.png" alt="" /> */}

        </form>

        <div className='lg:w-1/2 lg:border-l-2 flex-wrap p-10'>
        <h1 className='text-3xl font-bold'>Recent Notes-</h1>
        <div className='flex flex-wrap h-90% gap-5 mt-5 overflow-auto'>
          {task.map(function(elem,idx){
            return  <div key={idx} className='h-52 w-40 relative rounded-2xl text-black bg-[url("https://imgs.search.brave.com/j1AZiB4zijAMS1zJ136L7vJE1hifE2ksUfGs27cobII/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tcGhv/dG8vd2hpdGUtcGFw/ZXItc3RpY2t5LW5v/dGUtZGVzaWduLWVs/ZW1lbnRfNTM4NzYt/MTAyMzM5My5qcGc_/c2VtdD1haXNfaHli/cmlkJnc9NzQwJnE9/ODA")] bg-cover px-5 py-9'>
              <p 
               onClick={()=>{
                deleteNote(idx)
               }}
               className='absolute cursor-pointer top-7 right-2 bg-red-900 p-1 rounded-full text-xs'>Delete</p>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className=' leading-tight font-medium text-gray-500'>{elem.details}</p>
            </div>

          })}
       
        </div>
        </div>
    </div>
  )
}

export default Notes
