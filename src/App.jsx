import { useState } from 'react'
import './App.css'
import axios from 'axios'
import { MapComponent } from './components/MapComponent'





function App() {
  const [data, setData] = useState({})
  const [town, setTown] = useState('')


  const searchWeather = (e) => {
    if (e.key === 'Enter'&& town.trim() !== "") {
      axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${town}&units=metric&appid=8974fffd16c43f28e0fa5bc0101e50de`).then((response) => {
        setData(response.data)
        console.log(response.data);
        
      })
       setTown('')   
    }   
  }
  

  return (
    <>
      <div className='input-field'>
        <input type="text" value={town} onChange={(e) => setTown(e.target.value)}
        placeholder='Enter location' onKeyDown={searchWeather}/>
      </div>

      <div className='container'>
        <div className='header'>
          <div className='icon'>
            {data.weather? <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} />:null}
          </div>
          <div className='city'>
            <h1>{data.name}</h1>
            {data.main ? <h2>{data.main.temp.toFixed()} °C</h2> : null}
          </div>
        </div>
        <div className='desc'>
          {data.main ? <p> Feels like:{data.main.feels_like} °C</p> : null}
          {data.main ? <p>Huminidity: {data.main.humidity}%</p> : null}
          {data.wind ? <p>Wind: { data.wind.speed}  m/s</p>: null}
        </div>
        <div className='map'>
           {data.coord ? <MapComponent { ...data.coord} />: null}
        </div>
        
      </div>

    </>
  )
}

export default App
