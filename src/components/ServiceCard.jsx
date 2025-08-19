import React, { useState } from 'react'
import assets from '../assets/assets'
import { motion } from "motion/react"

const ServiceCard = ({ services, index }) => {
    const [position, setPosition] = useState({ x: 0, y: 0 })

    return (
        <motion.div
            initial={{opacity:0,y:30}}
            whileInView={{opacity:1,y:0}}
            transition={{duration:0.5,delay: index * 0.2}}
            viewport={{once:true}} 

            className="relative overflow-hidden max-w-lg m-2 sm:m-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-1xl shadow-gray-100 transform transition-all duration-300 hover:scale-105"
            onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setPosition({
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                })
            }}
            onMouseLeave={() => setPosition({ x: 0, y: 0 })}
        >
            {/* Gradient background that follows mouse */}
            <div
                className={`pointer-events-none blur-2xl rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 w-[300px] h-[300px] absolute z-0 transition-all duration-300 mix-blend-lighten `}
                style={{ top: position.y - 150, left: position.x - 150 }}
            />

            {/* Card Content */}
            <div className="flex items-center gap-10 p-8 hover:p-7.5 transition-all rounded-[10px] bg-white dark:bg-gray-900 z-10 relative">
                <div className="bg-gray-100 dark:bg-gray-700 rounded-full">
                    <img
                        src={services.icon}
                        alt=""
                        className="max-w-24 bg-white dark:bg-gray-900 rounded-full m-2"
                    />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-lg">{services.title}</h3>
                    <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">
                        {services.description}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}

export default ServiceCard
