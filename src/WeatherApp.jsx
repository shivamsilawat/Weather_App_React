import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import './InfoBox.css'
import { useState } from "react";


export default function WeatherApp(){

    const [weatherInfo, setWeatherInfo] =  useState({

        
        city: "Delhi",
        feelslike: 20.2,
        temp: 15.77,
        tempMin: 18,
        tempMax: 20,
        humidity: 20.9,
        weather: "Haze"
    });

    let updateInfo = (newInfo) =>{
        setWeatherInfo(newInfo);
    }

    return(
        <div className=" weatherApp">
            <h2> Weather app</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}