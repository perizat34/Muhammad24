import React, {useState,useEffect} from 'react'

const API = "https://jsonplaceholder.typicode.com/users"

function Home() {

  const [box,setBox] = useState(2)

  const[title,setTitle] = useState("")

  const[list,setList] = useState([])

     async function getUser() {

      try  {

            const res = await fetch(API)
            const data = await res.json()

       console.log(data);

       setList(data)
   
  } catch(error){
       console.log(error);
    
  }
      
} 
 

  useEffect(() => {
  
    getUser()

  },[])

  return (
    <div>
      Home
      <h1>{box}</h1>

      <button onClick={()=>setBox(box+1)}>Add</button>

      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
      <div>{title}</div>

    {
      list.map((item) =>(
        <div key={item.id}>
         <h4>{item.name}</h4>
         
        </div>
      ))
    }
    
    </div>
  )
}

export default Home
