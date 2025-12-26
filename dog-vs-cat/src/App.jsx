import React from "react"
import style from "./App.module.css"
import Header from "./elements/Header/Header.jsx"
import Centre from "./elements/center/Centre.jsx"
import Image from "./elements/image placeholder/Image.jsx"

function App() {

  return (
    <>
    <div className={style.container}>
      <Header></Header>
      <Centre></Centre>
      <Image></Image>
      <p className={style.model}>Built with PyTorch • Model trained on PetImages dataset</p>
    </div>
    </>
  )
}

export default App
