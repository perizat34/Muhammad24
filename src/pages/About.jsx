import React,{useState,useEffect} from 'react'
import axios from "axios"

const API ="https://dummyjson.com/recipes"


function About() {

  const[list,setlist] =useState([])

   async function getProduct(){
    try{
      const res = await axios.get(API)

      console.log(res);

      setlist(res.data.recipes)
      
    }catch(error){

    console.log(error);
    

    }
   }
     
    useEffect(()=>{
      getProduct()
    } , [])

  return (
    <div>
      About
            <h2>Recipes List</h2>

      {list.length > 0 ? (
        <ul>
          {list.map((item) => (
            <li key={item.id}>
              <h3>{item.name}</h3>
              <p>{item.cuisine}</p>
              <img src={item.image} alt={item.name} width={150} />
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading...</p>
      )}

    </div>
  )
}

export default About
