import { Button } from 'antd'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/global.css'

function Navbar() {
    const navigate = useNavigate()
    return (
        <nav>
            <h1>Priti Sutar</h1>
            <ul>
                <Button className='btn' onClick={() => { navigate('/') }}>Home</Button>
                <Button className='btn' onClick={() => { navigate('/about') }}>About</Button>
                <Button className='btn' onClick={() => { navigate('/education') }}>Education</Button>
                <Button className='btn' onClick={() => { navigate('/courses') }}>Courses</Button>
                <Button className='btn' onClick={() => { navigate('/experience') }}>Experience</Button>
            </ul>
        </nav>
    )
}

export default Navbar