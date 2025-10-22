// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import FacialExpression from './components/FacialExpression'
// import MoodSongs from './components/MoodSongs'

// function App() {
  
//   const [Songs, setSongs] = useState([ ])



//   return (
//     <>
//     <FacialExpression setSongs={setSongs}/>
//     <MoodSongs Songs={Songs}/>
//     </>
     
//   )
// }

// export default App
import { useState } from "react";
import FacialExpression from "./components/FacialExpression";
import MoodSongs from "./components/MoodSongs";

function App() {
  const [songs, setSongs] = useState([]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-900 to-gray-900 text-white flex flex-col items-center px-4">
      {/* Camera + Mood Detection */}
      <FacialExpression setSongs={setSongs} />

      {/* Recommended Songs */}
      <MoodSongs songs={songs} />
    </div>
  );
}

export default App;
