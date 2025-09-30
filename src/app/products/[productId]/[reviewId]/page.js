"use client"
import { useParams } from 'next/navigation';
import React from 'react';

const Page = () => {
    const {reviewId,productId}=useParams()
    // console.log(x);
    return (
        <div>
            <h1>review Id is{reviewId} for {productId}</h1>
        </div>
    );
}

export default Page;
