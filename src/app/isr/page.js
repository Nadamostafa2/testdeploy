import React from 'react';

const Page =async () => {
    async function getData() {
        const res=await fetch(process.env.NEXT_PUBLIC_API_URL ,{
            next:{revalidate:10}
        })
        const data= await res.json()
        return data;    
        // .then(res => res.json()).then(data => setMyData(data))
    }


    console.log(process.env.NEXT_PUBLIC_X, process.env.DB_Key)
const data= await getData()
    return (
        <div>
            <h1>isr</h1>
            {data.map(d=><h1 key={d.id}>{d.name}</h1>)}
        </div>
    );
}

export default Page;
