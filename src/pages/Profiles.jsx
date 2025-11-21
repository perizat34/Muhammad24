import React,{useState,useEffect} from 'react'
import axios from "axios"

const API="https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Ordinary_Drink"


function Profiles() {

    const[] =useState([])

   async function getProduct(){
    try{
      const res = await axios.get(API)

      console.log(res);

      setlist(res.data)
      
    }catch(error){

    console.log(error);
    

    }
   }
     
    useEffect(()=>{
      getProduct()
    } , [])

  return (
    <div>
      Profiles
    </div>
  )
}

export default Profiles 









