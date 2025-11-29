import React from 'react'
import './section.css'
import Diamaint from '../../assets/Diamaint.png'
import puh from '../../assets/puh.png'
import bacground from '../../assets/bacground.png'
import zvezd from '../../assets/_.png'
import golubika from '../../assets/golubika.png'
import tuman from '../../assets/tuman.png'

function Section() {
  return (
    <div>
      <div className="section">
        <div className="section1">\
          {/* <img className='diam' src={Diamaint} alt="" /> */}
          <h1>Diamaint</h1>
          <img className='puh' src={puh} alt="" />

          <div className="section2">
            <p>Натуральная <br />
              косметика <br />
              с привкусом <br />
              Ирландии</p>

            <h3>
              Diamaint — одуванчик в переводе <br />
              с ирландского <br />
              <br />
              <br /><br />
              Косметика, после которой вы уже <br />
              никогда не будете прежней и обретёте <br />
              новую жизнь, где наша продукция будет <br />
              вашим верным спутником и <br />
              помощником <br />
              <br />

              Используем всю силу природы, а так же <br />
              новейшие разработки индустрии вкупе <br />
              традиционными ирландскими  <br />
              рецептами для того, чтобы придать <br />
              вашей коже здоровый и цветущий вид
            </h3>
          </div>
          <div className='section3'>
            <img className='bacground' src={bacground} alt="" />
            <button className='vybrat'>выбрать продукт </button>
            <div className='text'>
              <img className='zvezda' src={zvezd} alt="" />
              Подбираем<br />
              комплекс<br />
              специально<br />
              для вашего<br />
              типа кожи
            </div>
            <div className='text2'>
              <p>Diamaint — только <br />
                натуральные <br />
                ингридиенты</p>
            </div>
            <div className="text3">
              <p>В основе — активные натуральные <br />
                комплексы, витамины С, А, РР, В И Е, <br />
                масла, воски, минералы и натуральные <br />
                солнцезащитные компоненты. </p>
            </div>
            <div className='golubika'>
              <img src={golubika} alt="" />
            </div>
            <div className='text4'>
              <p>Ингридиенты контролируются по <br />
                качеству и происхождению. <br />
                Большинство из них имеют <br />
                органический сертификат Ecoсert и Soil <br />
                Association. Сочетание компонентов в <br />
                каждой линейке подобрано с учетом <br />
                особенностей типа кожи.</p>
            </div>
            <div>  <img className='tuman' src={tuman} alt="" /></div>
          
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section