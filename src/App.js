import './App.css';
import Random from './Component/Random';
import Tag from './Component/Tag';

function App() {
  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-r from-purple-300 to-yellow-200 items-center overflow-x-hidden">
      <h1 className="absolute top-5 rounded-lg w-11/12 text-center px-10 py-2 text-4xl font-bold bg-white shadow-md">
        Random Gif Generator
      </h1>
      <div className="flex flex-col w-full items-center gap-y-10 mt-32">
        <Random />
        <Tag /> 
      </div>
    </div>
  );
}

export default App;
