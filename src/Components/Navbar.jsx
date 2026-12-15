import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeToggleBtn from './ThemeToggleBtn'
const Navbar = ({ theme, setTheme }) => {



    const [sidebarOpen, setSidebarOpen] = useState(false)



    return (
        <div className='flex justify-between items-center px-4 sm:px-12 lg:px-24
                        xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium bg-white/50
                        dark:bg-gray-900/70'>

            <img src={theme === 'dark' ? assets.logo_dark : assets.logo}
                alt="Logo" className="w-32 sw-w-40" />

            <div className={`text-gray-700 dark:text-white
                            sm:text-sm ${!sidebarOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'}
                            max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen
                            max-sm:h-full max-sm:flex-col max-sm:bg-primary 
                            max-sm:text-white max-sm:pt-20 flex 
                            sm:items-center gap-8 sm:gap-4 max-sm:gap-5
                            transition-all `}>

                <img src={assets.close_icon} alt="Close"
                    className="w-5 absolute top-4 right-4 sm:hidden"
                    onClick={() => setSidebarOpen(false)} />

                <a onClick={() => setSidebarOpen(false)} href="#" className="hover:border-b">Home</a>
                <a onClick={() => setSidebarOpen(false)} href="#services" className="hover:border-b">Services</a>
                <a onClick={() => setSidebarOpen(false)} href="#about" className="hover:border-b">Our Work</a>
                <a onClick={() => setSidebarOpen(false)} href="#about" className="hover:border-b">About</a>
                <a onClick={() => setSidebarOpen(false)} href="#contact-us" className="hover:border-b">Contact Us</a>
            </div>

            <div className='flex items-center gap-2 sm:gap-4'>

                <ThemeToggleBtn theme={theme} setTheme={setTheme} />

                <img
                    className=' w-8 sm:hidden'
                    src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon}
                    alt="Menu" onClick={() => setSidebarOpen(true)}

                />

                <a href="#contact-us" className='text-sm max-sm:hidden
                                flex items-center gap-2 bg-primary
                                text-white px-6 py-2 rounded-full
                                cursor-pointer hover:scale-103
                                transition-all'>
                    Connect <img src={assets.arrow_icon} width={14} alt="Connect" />
                </a>
            </div>
        </div>

    )
}

export default Navbar