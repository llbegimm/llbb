import React from 'react'
import D from '../../assets/D.svg'
import korzina from '../../assets/korzina.png'
import './header.css'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <div>
            <div className="header">
                <div className="header1">
                    <img src={D} alt="" />
                    <ul className='ul'>
                        <li> <Link to="pro"> О Продукте </Link> </li>
                        <li> <a href=""> Акции </a> </li>
                        <li> <a href=""> Полезное </a> </li>
                        <li> <a href=""> Каталог </a> </li>
                        <li> <a href=""> Авторы </a> </li>
                    </ul>
                    <div className="korz">
                        <img src={korzina} alt="" />
                        <div className="apps">
                            <a href=""> <span>Instagram</span> </a> <br />
                            <a href=""> <span>Facebook</span> </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header