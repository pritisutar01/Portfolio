import { Card } from 'antd'
import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import '../../src/styles/global.css'

function Index() {
  return (
    <>
      <Navbar />
      <Footer />
      <div id='footer-text'>Copyright © 2023 Priti Sutar.</div>
    </>
  )
}

export default Index