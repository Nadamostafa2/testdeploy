"use client"
import React, { useEffect, useState } from 'react';

const Page = () => {
    const[myData,setMyData]=useState([])
    console.log(process.env.NEXT_PUBLIC_X ,process.env.DB_Key)

    useEffect(()=>{
        fetch(process.env.NEXT_PUBLIC_API_URL).then(res=>res.json()).then(data=>setMyData(data))
    },[])
    if(myData.length===0) return <h1>Loading.....</h1>
    return (
        <div>
            <h1>CSR</h1>
            {myData.map(d=><h1 key={d.id}>{d.name}</h1>)}
        </div>
    );
}

export default Page;
