import React from 'react'
import assets from '../assets/assets'
import Title from './title'
import ServiceCard from './ServiceCard'

const Services = () => {

    const serviceData = [
        {
            title: "Advertising",
            description: "We turn bold ideas into captivating campaigns that leave a lasting impression. ",
            icon: assets.ads_icon
        }, {
            title: "Content Marketing",
            description: "We help you execute your plan and deliver results that exceed expectations.",
            icon: assets.marketing_icon
        }, {
            title: 'Content writing',
            description: 'We help you create a marketing strategy that drives results.',
            icon: assets.content_icon,
        }, {
            title: 'Social media',
            description: 'We help you build a strong social media presence andengage with your audience.',
            icon: assets.social_icon,
        }

    ]

    return (
        <div id="services"
            className='relative flex flex-col items-center gap-7 px-4
                    sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
            <img src={assets.bgImage2} alt="Background" className="absolute -top-110 -left-70 -z-1 dark:hidden " />

            <Title title="How can we Help?" desc="from strategy to execution, we've got you covered " />
            <div className='flex flex-col md:grid grid-cols-2 '>
                {serviceData.map((service, index) => (
                    <ServiceCard key={index} service={service} index={index} />
                ))}</div>

        </div>
    )
}

export default Services