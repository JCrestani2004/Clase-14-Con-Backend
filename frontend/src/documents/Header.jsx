import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='header'>
        <Link to={"/generos"} href="#" className='btn'>Generos</Link>
        <Link to={"/plataformas"} href="#" className='btn'>Plataformas</Link>
        <Link to={"/juegos"} href="#" className='btn'>Juegos</Link>
    </div>
  )
}

export default Header