import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from "motion/react"

function Services() {
    const servicesData = [
        {
            title: "Advertising",
            description:
                "We turn bold ideas into powerful ad campaigns that build awareness and drive measurable results.",
            icon: assets.ads_icon,
        },
        {
            title: "Content Marketing",
            description:
                "We create and distribute valuable content strategies that attract, engage, and retain your audience.",
            icon: assets.marketing_icon,
        },
        {
            title: "Content Writing",
            description:
                "We craft clear, compelling, and creative content that connects with readers and strengthens your brand voice.",
            icon: assets.content_icon,
        },
        {
            title: "Social Media",
            description:
                "We help brands grow online through engaging posts, strategies, and campaigns tailored for every platform.",
            icon: assets.social_icon,
        },
    ]

    return (
        <motion.div
            initial="hidden"
            whileInView='visible'
            viewport={{once:true}}
            transition={{staggerChildren:0.2}}
            id="services"
            className="relative flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
        >
            <img
                src={assets.bgImage2}
                alt=""
                className="absolute -top-110 -left-70 -z-1 dark:hidden"
            />

            <Title
                title="How can we help"
                desc="Discover tailored solutions designed to grow your brand and achieve your goals."
            />

            <div className="flex flex-col md:grid grid-cols-2">
                {servicesData.map((services, index) => (
                    <ServiceCard key={index} services={services} index={index} />
                ))}
            </div>
        </motion.div>
    )
}

export default Services
