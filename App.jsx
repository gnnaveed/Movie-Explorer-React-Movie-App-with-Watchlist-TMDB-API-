import { useEffect, useState } from "react";
import Banner from "./components/Bannner";
import Movies from "./components/Movies";
import Navbar from "./components/Navbar";
import WatchList from "./components/WatchList";
import "./index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [watchList, setWatchList] = useState([]);

  // Add to watchlist
const handleAddtoWatchList = (movieObj) => {
  if (!watchList.some((m) => m.id === movieObj.id)) {
    const newList = [...watchList, movieObj];
    setWatchList(newList);
    localStorage.setItem('moviesApp', JSON.stringify(newList));
    console.log("Added movie:", movieObj);
    console.log("Updated watchlist:", newList);
  }
};


  // Remove from watchlist
  const handleRemoveFromWatchList = (movieObj) => {
    const newList = watchList.filter((m) => m.id !== movieObj.id);
    setWatchList(newList);
    console.log("Removed movie:", movieObj);
    console.log("Updated watchlist:", newList);
  };







useEffect(()=>{
  let moviesFromLocalStorage = localStorage.getItem('moviesApp')
  if(!moviesFromLocalStorage){
    return
  }
  setWatchList(JSON.parse(moviesFromLocalStorage))
},[])


  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Movies
                watchList={watchList}
                handleAddtoWatchList={handleAddtoWatchList}
                handleRemoveFromWatchList={handleRemoveFromWatchList}
              />
            </>
          }
        />
      <Route
  path="/watchlist"
  element={
    <WatchList
      watchList={watchList}
      setWatchList={setWatchList}      // ✅ pass it here
      handleRemoveFromWatchList={handleRemoveFromWatchList}
    />
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;




















// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div className="flex items-center justify-center gap-6 mt-10">
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo w-24" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react w-24" alt="React logo" />
//         </a>
//       </div>

//       <h1 className="text-4xl font-bold text-blue-500 text-center mt-6 underline">
//         Vite + React + TailwindCSS</h1>

//       <div className="card text-center mt-6">
//         <button
//           className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           count is {count}
//         </button>

//         <p className="mt-4 text-gray-600">
//           Edit <code className="font-semibold">src/App.jsx</code> and save to test HMR
//         </p>
//       </div>

//       <p className="read-the-docs text-center mt-4 text-gray-500">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

//  export default App
