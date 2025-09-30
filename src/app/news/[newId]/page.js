"use client"
import { useParams } from 'next/navigation';
import React from 'react';

const Page = () => {
    const {newId}=useParams()
    return (
        <div>
            <h1>new Id is {newId}</h1>
        </div>
    );
}

export default Page;
