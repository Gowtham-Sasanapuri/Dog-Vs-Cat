import React from "react";
import Dog from "./dog.svg"
import Cat from "./cat.svg"
import style from "./result.module.css"
import check from "./check-circle.svg"

export default function Result({data}){
    
    return (
        <>
        <div>
            <div className={style.box}>
                <div className={style.status}>
                    <p><span><img src={check} alt="check" /></span>Prediction complete</p>
                </div>
                <div className={style.class}>
                    <div>
                        {
                        (data.prediction === "Dog") ? (<img src={Dog} alt="Dog"></img>) : (<img src={Cat} alt="Cat"></img>)
                    }
                    </div>
                    <div>
                        {
                        (data.prediction === "Dog") ? (<p>Dog</p>) : (<p>Cat</p>)
                        }
                    </div>
                </div>
                <div className={style.confidence}>
                    <p>Confidence Score</p>
                    <p style={{fontSize:"2rem"}}>{(data.confidence*100).toFixed(0)}%</p>
                </div>
                <div className={style.confidence_bar}>
                    <div className={style.bar}>
                        <div className={style.bar_fill}
                        style={{
                            width : `${data.confidence*100}%`
                        }}></div>
                    </div>
                    <div className={style.values}>
                        <p>0</p>
                        <p>50</p>
                        <p>100</p>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}