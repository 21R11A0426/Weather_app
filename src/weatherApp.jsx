import Search from "./searchBox";
import Detail from "./detail";
import { useState } from "react";
import { useEffect } from "react";
export default function WeatherApp(){
     let [intial_info,setInfo]=useState({
      city: "Delhi",
      description: "light rain",
      feelsLike: 31.37,
      humidity: 73,
      temp: 28.14,
      temp_max: 28.14,
      temp_min: 28.14,
     })
     let changeInfo=(result)=>{
        setInfo(result)
     }
    return(
        <div style={{textAlign:"center"}}>
            <h3>Weather App</h3>
            <Search updateInfo={changeInfo}></Search>
            <Detail info={intial_info}></Detail>
        </div>
    )
}