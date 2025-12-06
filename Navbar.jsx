import React from 'react'

import cinema from '../assets/MovieLogo.png';

import {Link} from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='flex border space-x-8 items-center pl-3 py-4'>
        <img  className='w-[120px] h-[100px]'src={cinema} alt="Cinema Logo" />

      <Link to='/'   className='text-red-800 text-3xl font-bold'>Movies</Link>

      <Link to='/watchlist' className='text-blue-900 text-3xl font-bold'>WatchList</Link></div>

    )
}

export default Navbar


