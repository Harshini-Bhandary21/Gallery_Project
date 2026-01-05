import React, { useEffect, useState } from 'react'

function App() {

  const [userData, setuserData] = useState([])
  const [idx, setidx] = useState(1)
  const response = async ()=>{
    const res = await fetch(`https://picsum.photos/v2/list?page=${idx}&limit=15`)
    const data = await res.json()
    console.log(data)
    setuserData(data)
  } 
  
  useEffect(()=>{
    response();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },[idx])
  return (
    <div className='h-full '>
      <div className='h-[90%] flex flex-wrap justify-center gap-4 mt-4'>
        {userData.map((elem, idx)=>{
          return (
            <div key={idx}>
              <img src={elem.download_url} alt="img" className='h-65 w-75'/>
              <p className='text-l text-bold'>Author: {elem.author}</p>
            </div>
          )
        })}
      </div>

      <div className='h-[10%] flex justify-center gap-4 mt-4 mb-4'>
        <button 
          onClick={()=>{
            if(idx>1){
              setidx(idx-1)
            }
          }}
          className='h-10 w-20 bg-amber-500 rounded-lg text-bolder'>
          Prev
        </button>
        <button
          onClick={()=>{
            setidx(idx+1)
          }}
          className='h-10 w-20 bg-amber-500 rounded-lg text-bolder'>
          Next
        </button>
      </div>
    </div>
  )
}

export default App