import React from 'react'
import './section2.css'
import wom from '../../assets/women.png'
import gul from '../../assets/gul.png'
import golub from '../../assets/3golub.png'
import tuman from '../../assets/tuman.png'

function Section2() {
    return (
        <div>
            <div className='women'>
                <div className="women1">
                    <div><h1 className='diamaint'> Diamaint</h1></div>
                    <div className='mini'>
                        <img className='wum' src={wom} alt="" />
                        <img src={tuman} alt="" />
                        <img className='golub' src={golub} alt="" />
                    </div>
                    <div>
                        <p className='pro'>
                            Протестировали и <br />
                            довольны результатом
                        </p>
                        <br />
                        <h1 className='tex'>6800 <br />
                            женщин</h1>
                        <br />
                        <br />
                        <p className='pro'>
                            96% женщин заметили положительный результат уже <br />
                            после недели использования линейки средств. Кожа <br />
                            стала более ухоженной, увлажненной и напитанной. <br />
                            Исчезли или значительно уменьшились воспаления. <br />
                            А приятный аромат и легкая текстура стали <br />
                            отличным дополнением с утренне-вечерним <br />
                            ритуалам ухода
                        </p>
                    </div>
                </div>
                <img className='gul' src={gul} alt="" />
            </div>
        </div>
    )
}

export default Section2