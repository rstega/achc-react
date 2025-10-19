import { useState } from 'react'

import './App.css'
import Header from './compenents/Header/Header'
import Banner from './compenents/banner/banner'
import Responsibilities from './compenents/section1/section1'
import Objectives from './compenents/Objectives/Objectives'
import Partners from './compenents/partners/partners'
import GetInvolved from './compenents/Get-einvolved/involved'
import Footer from './compenents/Footer/Footer'
import NOTApp from './compenents/notapp/notapp'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Banner />
      <NOTApp />
      <Responsibilities />
      <Objectives />
      <Partners />
      <GetInvolved />
      <Footer />
    </>
  )
}

export default App
