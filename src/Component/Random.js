import React, { useState, useEffect } from 'react';
import Spinner from './Spinner';
import axios from 'axios';

const Random = () => {
  const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
  const [gif, setGif] = useState('');
  const [loading, setLoading] = useState(false);







//   async function fetchData() {
//     try {
//       setLoading(true);
//       const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
//       const { data } = await axios.get(url);
//       const imageSource = data.data.images.downsized_large.url;
//       setGif(imageSource);
//       setLoading(false);
//     } catch (error) {
//       console.error('Error fetching random gif:', error);
//       setLoading(false);
//     }
//   }


async function fetchData() {
  try {
    setLoading(true);
   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;

    const { data } = await axios.get(url);

    // Check if valid gif data exists
    if (data?.data?.images?.downsized_large?.url) {
      const imageSource = data.data.images.downsized_large.url;
      setGif(imageSource);
    } else {
      console.warn("No gif found for this tag.");
      setGif(''); // Optional: set a default "not found" image here
    }
  } catch (error) {
    console.error('Error fetching gif:', error);
    setGif('');
  } finally {
    setLoading(false);
  }
}



  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-1/2 h-[400px] bg-green-400 rounded-lg border border-black flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Random Gif</h1>

      {loading ? <Spinner /> : <img src={gif} alt="Random Gif" className="w-full h-[250px] object-contain" />}

      <button
        onClick={fetchData}
        className="bg-white px-4 py-2 mt-4 rounded-lg font-bold hover:bg-gray-200 transition"
      >
        Generate
      </button>
    </div>
  );
};

export default Random;
