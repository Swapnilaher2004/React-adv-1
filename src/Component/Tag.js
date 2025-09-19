import React, { useState, useEffect } from 'react';
import Spinner from './Spinner';
import axios from 'axios';

const Tag = () => {
  const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
  const [gif, setGif] = useState('');
  const [loading, setLoading] = useState(false);
  const [tag, setTag] = useState('car');

  async function fetchData() {
    try {
      setLoading(true);
      const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
      const { data } = await axios.get(url);
      const imageSource = data.data.images.downsized_large.url;
      setGif(imageSource);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching tag gif:', error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="w-1/2 h-[480px] bg-green-400 rounded-lg border border-black flex flex-col items-center p-4">
      <h1 className="text-2xl font-bold mb-4">Tagged Gif</h1>

      {loading ? <Spinner /> : <img src={gif} alt="Tagged Gif" className="w-full h-[250px] object-contain" />}

      <input
        type="text"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        placeholder="Enter a tag"
        className="mt-4 px-4 py-2 rounded-md w-2/3 text-center"
      />

      <button
        onClick={fetchData}
        className="bg-white px-4 py-2 mt-4 rounded-lg font-bold hover:bg-gray-200 transition"
      >
        Generate
      </button>
    </div>
  );
};

export default Tag;
