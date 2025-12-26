import React from "react";
import style from "./Centre.module.css"
import light from "./images/zap.svg"
import shield from "./images/shield.svg"
import time from "./images/clock.svg"

export default function Centre(){
    return (
        <>
            <div className={style.content}>
                <div className={style.power}>
                    <div></div>
                    <p>Powered by Deep Learning</p>
                </div>  
                <div className={style.heading}>
                    <p>Dog vs Cat</p>
                    <p className={style.sub}>Image Classifier</p>
                </div>    
                <div className={style.description}>
                    <p>Upload an image and let our convolutional neural network</p>
                    <p>identify whether it's a dog or a cat with high accuracy.</p>
                </div>
                <div className={style.features}>
                    <div>
                        <div>
                            <img src={light} alt="light"/>
                        </div>
                        <div className={style.feature}>
                            <p>Fast Inference</p>
                            <p>&lt;1 second</p>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img src={shield} alt="acc" />
                        </div>
                        <div className={style.feature}>
                            <p>High Accuracy</p>
                            <p>70%+ precision</p>
                        </div>
                    </div>
                    <div>
                        <div>
                            <img src={time} alt="speed" />
                        </div>
                        <div className={style.feature}>
                            <p>Real time</p>
                            <p>Instant results</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}