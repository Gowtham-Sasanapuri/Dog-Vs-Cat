import React, { useRef, useState } from "react";
import style from "./Image.module.css"
import Drop from "./share (1).svg"
import Loader from "../loader/loader.jsx";
import Result from "../Result/result.jsx";

export default function Image() {
    let [path, setpath] = useState("")
    let [ImageFile,SetImage] = useState(null)
    let [prediction,setPredict] = useState("")
    let [predicted_data,setdata] = useState("")
    let inputTag = useRef(null)
    let click = () => {
        inputTag.current.click()
    }

    let drag = (e) => {
        e.preventDefault()
    }

    let drop = (e) => {
        e.preventDefault()
        let file = e.dataTransfer.files?.[0]
        if(!file) return
        const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
        if (!allowedTypes.includes(file.type)) return;
        setpath(URL.createObjectURL(file));
        SetImage(file)
    }

    let predict = async () => {
        setPredict("false")
        if (!ImageFile) return
        let form = new FormData()
        form.append("image",ImageFile)
        try{
            let response = await fetch(" http://127.0.0.1:5000/predict",{
                method:"POST",
                body : form,   
                mode : "cors"
            })
            let data = await response.json()
            setdata(data)
            console.log(data)
            setPredict("true")
        }catch(err){
            console.log(err)
        }
    }

    return (
        <>
            <div className={style.drag}>
                <div className={style.place}>
                    {
                        path ?
                            (<img src={path} alt="" className={style.SelectedImg} />)
                            : (<div className={style.ImageSelect} onClick={() => click()}
                                onDragOver={(e) => drag(e)}
                                onDrop={(e) => drop(e)}
                            >
                                <input ref={inputTag} type="file" className={style.input} accept=".jpg,.jpeg,.png,.webp"
                                onChange={(e) => {
                                    setpath(URL.createObjectURL(e.target.files[0]))
                                    SetImage(e.target.files[0])
                                    console.log("image uploaded")
                                    console.log(ImageFile,">>>",e.target.files);
                                    
                                }}/>
                                <img src={Drop} alt="box" />
                                <p style={{color:"white",
                                    fontWeight : 800,
                                    fontSize:"1.3rem"
                                }}>Drag & Drop an image</p>
                                <p
                                style={{
                                    color : "#5b697f"
                                }}>or click to browse files</p>
                            </div>)
                    }
                </div>
                <div>
                    {
                        path && 
                        <div className={style.buttons}>
                            <button onClick={() => {setpath("")
                                setPredict("")
                            }} className={style.clear}>clear</button>
                            <button className={style.predict} onClick={() => predict()}>Predict</button>
                        </div>
                    }
                </div>
                {
                    (prediction == "false") ? 
                    (<Loader></Loader>) : (null)
                }
                {
                    (prediction == "true") ?
                    (<Result data={predicted_data}></Result>) : (null)
                }
                
            </div>
        </>
    )
}