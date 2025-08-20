"use client"

import Image from "next/image";
import styles from "./page.module.css";
import { motion, scale } from "motion/react"

export default function Home() {
  const data = [
    {
      id:1,
      image: "🍏",
    },
    {
      id:2,
      image: "🍅",
    },
    {
      id: 3,
      image: "🍉"
    },
    {
      id: 4,
      image: "🍎"
    },
    {
      id: 5,
      image: "🌽"
    },
    {
      id: 6,
      image: "🧀"
    },
    {
      id: 7,
      image: "🍟"
    },
    {
      id: 8,
      image: "🍊"
    },
    {
      id: 9,
      image: "🍋‍🟩"
    },
    {
      id: 10,
      image: "🥝"
    },
  ]

  const cardVariants = {
    offscreen: {
        y: 30,
        opacity: .5,
        scale: 1
    },
    onscreen: {
        y: -50,
        rotate: -15,
        opacity: 1,
        scale: 1.2,
        transition: {
            type: "spring",
            bounce: 0.4,
            duration: 0.9,
        },
    },
}

  return (
    <div>
      <h1 style={{textAlign:"center",color:"purple",fontSize:"3rem",fontFamily:"monospace",textDecorationLine:"underline"}}>Scroll Animation</h1>
      <div style={{display:"flex",flexWrap:"wrap",width:"20%",margin:"0 auto",gap:"3rem", justifyContent:"center"}}>
        {data.map(i => 
          <motion.div 
            initial="offscreen"
            whileInView="onscreen"
            key={i.id} className="card">
              <motion.div whileTap={{scale:.9}} variants={cardVariants} style={{fontSize:"10rem"}}>{i.image}</motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
