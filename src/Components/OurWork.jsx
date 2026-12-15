import React from 'react'
import Title from './Title'
import assets from '../assets/assets'
const OurWork = () => {

  const workData = [
    {
      title: 'mobile app Marketing',
      dec: 'We create visually stunning and user-friendly mobile apps that captivate users and drive engagement.',
      image: assets.work_mobile_app
    }, {
      title: 'Dashboard Design',
      dec: 'We create visually stunning and user-friendly mobile apps that captivate users and drive engagement.',
      image: assets.work_dashboard_management
    }, {
      title: 'Fitness App Design',
      dec: 'We create visually stunning and user-friendly mobile apps that captivate users and drive engagement.',
      image: assets.work_fitness_app
    }
  ]

  return (
    <div id="our-work"
      className='flex flex-col items-center gap-7 px-4 sm:px-12
                 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white'>
      <Title title="Our Work" desc="From concept to completion, we bring your ideas to life." />

      <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl'>
        {
          workData.map((work, index) => (
            <div key={index} className='hover:scale-102 duration-500 transition-all cursor-pointer'>
              <img src={work.image} className='w-full rounded-xl' />
              <h3 className='mt-3 mb-2 text-lg font-simibold'>{work.title}</h3>
              <p className='text-sm opacity-60 w-5/6'>{work.dec}</p>
            </div>
          ))
        }
      </div>

    </div>
  )
}

export default OurWork