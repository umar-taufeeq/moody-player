// import React, { useEffect, useRef } from 'react';
// import * as faceapi from 'face-api.js';
// import './FacialExpression.css';
// import axios from 'axios';

// export default function FacialExpression({setSongs}) {
//     const videoRef = useRef();

//     const loadModels = async () => {
//         const MODEL_URL = '/models';
//         await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
//         await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
//     };

//     const startVideo = () => {
//         navigator.mediaDevices.getUserMedia({ video: true })
//             .then((stream) => {
//                 videoRef.current.srcObject = stream;
//             })
//             .catch((err) => console.error("Error accessing webcam: ", err));
//     };

//     async function detectMood() {

//         const detections = await faceapi
//             .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
//             .withFaceExpressions();
//         let mostProableExpression = 0
//         let _expression = '';

//         if (!detections || detections.length === 0) {
//             console.log("No face detected");
//             return;
//         }

//         for (const expression of Object.keys(detections[ 0 ].expressions)) {
//             if (detections[ 0 ].expressions[ expression ] > mostProableExpression) {
//                 mostProableExpression = detections[ 0 ].expressions[ expression ]
//                 _expression = expression;
//             }
//         }

//         //console.log(_expression)
//              axios.get(`http://localhost:5000/songs?mood=${_expression}`)
//             .then(response => {
//                 console.log(response.data);
//                 setSongs(response.data.songs);
//             })     
//     }

//     useEffect(() => {
//         loadModels().then(startVideo);
        
//     }, []);

//     return (
//         <div className='mood-element'>
//             <video
//                 ref={videoRef}
//                 autoPlay
//                 muted
//                 className='user-video-feed'
//             />
//             <button onClick={detectMood}>Detect Mood</button>
//         </div>
//     );
// }
import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";

export default function FacialExpression({ setSongs }) {
  const videoRef = useRef();
  const [expression, setExpression] = useState("");

  const loadModels = async () => {
    const MODEL_URL = "/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
  };

  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => console.error("Error accessing webcam: ", err));
  };

  async function detectMood() {
    const detections = await faceapi
      .detectAllFaces(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (!detections || detections.length === 0) {
      console.log("No face detected");
      return;
    }

    let bestExp = "";
    let bestValue = 0;

    for (const expression in detections[0].expressions) {
      if (detections[0].expressions[expression] > bestValue) {
        bestValue = detections[0].expressions[expression];
        bestExp = expression;
      }
    }
    setExpression(bestExp);

    const res = await axios.get(
      `http://localhost:5000/songs?mood=${bestExp}`
    );
    setSongs(res.data.songs);
  }

  useEffect(() => {
    loadModels().then(startVideo);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4 mt-8 w-full">
      <div className="w-full max-w-md aspect-video rounded-xl overflow-hidden shadow-lg border border-indigo-400">
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full object-cover"
        />
      </div>
      {expression && (
        <p className="text-lg font-semibold text-white">
          Current Mood: <span className="capitalize text-indigo-400">{expression}</span>
        </p>
      )}
 <button
  onClick={detectMood}
  className="px-6 py-2 bg-indigo-500 rounded-lg shadow 
             hover:bg-indigo-800 transition transform 
             active:scale-95 active:animate-pulse"
>
  Detect Mood
</button>


    </div>
  );
}
