import React from "react";
import cpu from "./cpu.svg"
import github from "./github.svg"
import style from "./header.module.css"

export default function Header(){
    return(
        <>
        <div className={style.header}>
            <div className={style.logoDiv}>
                <div className={style.logoImg}>
                    <img src={cpu} alt="logo" className={style.logo}/>
                </div>
                <p>PetClassify</p>
            </div>
            <div className={style.GitHub}>
                <div className={style.githubLogo}>
                    <img src={github} alt="Source" />
                </div>
                <p>Source</p>
            </div>
        </div>
        </>
    )
}