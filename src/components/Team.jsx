import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'
import { motion } from "motion/react"

const Team = () => {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-800 dark:text-white">
            <Title
                title="Meet the team"
                desc="A passionate group of creatives, strategists, and innovators dedicated to bringing ideas to life."
            />

            <div

                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 mt-6">
                {teamData.map((team, index) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        key={index}
                        className="flex flex-col items-center text-center gap-4 p-6 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 shadow-lg shadow-gray-100 dark:shadow-white/5 hover:shadow-2xl hover:scale-105 transition-all duration-500"
                    >
                        <img
                            src={team.image}
                            className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 dark:border-gray-700"
                            alt={team.name}
                        />
                        <div>
                            <h3 className="font-bold text-base">{team.name}</h3>
                            <p className="text-sm opacity-70">{team.title}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}

export default Team
