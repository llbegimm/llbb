import React from 'react'
import Header from '../header/Header'
import { Outlet } from 'react-router-dom'
import Footer from '../footer/Footer'
import Section from '../section/Section'
import Section2 from '../section2/Section2'

function Layout() {
  return (
    <div>
      <Header />
      {/* <Section /> */}
      <Outlet />
      <Footer />
    </div>
  )
}

export default Layout