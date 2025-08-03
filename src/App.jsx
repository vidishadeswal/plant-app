import React from 'react'
import plant from './assets/plant.gif'

function App() {
  return (
    <div className="App">
      <div className="heading">
        <h1>Hi! Welcome to Plant's App</h1>
        <img src={plant} alt="" className='plant-img'/>
      </div>
      <br />
      <br />
      <div className="mood">
        <h2>How do you feel today?</h2>
        <br />
        <div className="mood-buttons">
          <button className="happy">Happy</button> <img src="" alt="" />
          <br />
          <button className="sad">Sad</button> <img src="" alt="" />
          <br />
          <button className="angry">Angry</button> <img src="" alt="" />
          <br />
          <button className="confused">Confused</button> <img src="" alt="" />
          <br />
          <button className="neutral">Neutral</button> <img src="" alt="" />
        </div>
      </div>
    </div>
  );
}

export default App
