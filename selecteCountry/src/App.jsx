import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

const data = [
  {
    country: "India",
    cities: ["Pune", "Mumbai", "Hyderabad", "Delhi", "Bangalore"]
  },
  {
    country: "US",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Miami"]
  },
  {
    country: "UK",
    cities: ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"]
  },
  {
    country: "Australia",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"]
  },
  {
    country: "Japan",
    cities: ["Tokyo", "Osaka", "Kyoto", "Nagoya", "Sapporo"]
  }
];




function App() {
  const [selectCountry, setselectCountry] = useState('')


  const handleSelectedCountry = (e) => {
    setselectCountry(e.target.value);
  }


  const objectCountry = data.find((local) => local.country === selectCountry);


  return (
    <div className="app-container">
      <h1>Select a Country</h1>
      <select value={selectCountry} onChange={handleSelectedCountry}>
        {data.map((area) => (
          <option key={area.country} value={area.country}> {area.country}</option>
        ))}

      </select>

      {objectCountry && (
        <>
          <h3>Cities in {selectCountry}</h3>
          <ul>
            {objectCountry.cities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default App
