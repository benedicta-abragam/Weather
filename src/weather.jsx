import { useState } from "react"
import axios from "axios"

const Weather = () => {

        const[city, setcity] = useState("")

        const[weather,setweather] = useState("")
        const [temp, settemp] = useState("- °C")
        const [desc , setdesc] = useState("")
        const [cityname, setcityname] =useState("--")
        const[humi, sethumi] = useState("")
       
       function cityvalue(evt){
        setcity(evt.target.value)
       
       }
        function Getweather(){
            let weather = axios(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=743583d2b5e14f2a71c2b5251eb6c30a`)

            weather.then(function(usedata){
                console.log(usedata.data)
                setweather(usedata.data.weather[0].main)
                setdesc(usedata.data.weather[0].description)
                settemp(usedata.data.main.temp)
                setcityname(usedata.data.name)
                 sethumi(usedata.data.main.humidity)
            })

            weather.catch(function(err){
                console.log("invaild")
            })

        }

    return (

        <div className="container">
            <div className="box">

                <div className="head">
                    <h1 className="heading">Weather⛅</h1>
                    <input type="text" className="inp" onChange={cityvalue} /> <br />
                    <button className="btn" onClick={Getweather}>Get report</button>
                </div>

                <div className="wther">

                    <div className="wther-1">
                        <h1>{cityname}</h1>
                        <h1>{temp}</h1>
                    </div>
                    <div className="wther-2">
                        <p>Weather: {weather}</p>
                        <p>Humidity: {humi}</p>
                        <p>Desc:{desc}</p>
                    </div>

                </div>
            </div>
        </div>


    )
}
export default Weather