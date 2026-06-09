import { Button } from 'antd';
import React from 'react'
import { useNavigate } from 'react-router-dom'
import '../../styles/global.css'

function Footer() {
    const navigate = useNavigate();
    return (
        <>
            <div id='footerbox'>
                <div id='footname'>
                    <h1>Priti Sutar</h1>
                    <p>Fullstack Developer , having experience in React, Node.js, and MongoDB</p>
                </div>
                <div className='footer-links'>
                    <Button className='btn' onClick={() => { navigate('/') }}>Home</Button>
                    <Button className='btn' onClick={() => { navigate('/about') }}>About</Button>
                    <Button className='btn' onClick={() => { navigate('/education') }}>Education</Button>
                    <Button className='btn' onClick={() => { navigate('/courses') }}>Courses</Button>
                    <Button className='btn' onClick={() => { navigate('/experience') }}>Experience</Button>
                </div>

                <div id='footcontact'>
                    <h3>Contact Me :7841803965</h3>
                    <p>Email: pritisutar012002@gmail.com</p>
                </div>
            </div>

         
        </>
    )
}

export default Footer