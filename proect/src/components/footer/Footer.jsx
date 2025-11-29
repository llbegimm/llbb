import React from 'react'
import './footer.css'


function Footer() {
  return (
    <div>
      <div className='footer'>
      <div className="blok">
        <h1> Контакты</h1>
        <p>+7 495 550 50 50</p>
        <h6>Москва, Пресенеский Вал 21</h6>
         <div className="ikonki">
        <img src={inst} alt="" />
        <img src={ff} alt="" />
      </div>
      </div>
     
      
    </div>
    </div>
  )
}

export default Footer