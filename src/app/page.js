"use client"
import Image from "next/image";
// import styles from "./page.module.css";
import "bootstrap/dist/css/bootstrap.css"
import { useEffect } from "react";

export default function Home() {
  useEffect(()=>{
    import ("bootstrap/dist/js/bootstrap.bundle")
  },[])
  return (
    <>
    <h1 className="h">Hello</h1>
    <button className="btn btn-danger">delete</button>
    </>
  );
}
