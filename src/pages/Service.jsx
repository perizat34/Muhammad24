import React, { useState, useEffect } from 'react'
import axios from "axios"
import { DiApple } from "react-icons/di";
import { RiShoppingCartLine } from "react-icons/ri";
import { FaHeart } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";






const API = "https://dummyjson.com/quotes"

function Service() {

    const [box, setBox] = useState([])

    async function getQuotes() {
        try {
            const res = await axios.get(API)

            console.log(res);

            setBox(res.data.quotes)

        } catch (error) {

            console.log(error);


        }
    }

    useEffect(() => {
        getQuotes()
    }, [])




    return (
        <div>
            Service
            {
                box.map((item) => (
                    <div key={item.id} >
                        <p>{item.author}</p>
                        <p>{item.quotes}</p>
                        <DiApple  className='apple'/>
                        <RiShoppingCartLine className='rishoppingcartline' />
                        <FaHeart className='heart' />
                        <RxAvatar  className='avatar'/>





                    </div>
                ))}

        </div>

    )
}

export default Service
