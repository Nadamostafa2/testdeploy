"use client"
import { useParams } from 'next/navigation';
import React from 'react';

const Page = () => {
     const {newId , pointId}=useParams()
    return (
        <div>
            <h1>new Id is {newId} , point Id is {pointId}</h1>
        </div>
    );
}

export default Page;
