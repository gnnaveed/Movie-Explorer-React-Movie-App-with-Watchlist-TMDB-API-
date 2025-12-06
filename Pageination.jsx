import _default from "eslint-plugin-react-refresh";
import React from "react";

function Pageination ({handlePrev , handleNext , pageNo}){
    return(
       <div className='flex justify-center items-center p-4 m-4 gap-4 bg-black/50'>

            <div onClick={handlePrev}  className=' text-black cursor-pointer hover:text-yellow-400 hover:scale-110 transition-transform duration-200'><i className="fa-solid fa-arrow-left"></i></div>
          <div className="text-white text-xl font-bold ">{pageNo}</div>
            <div onClick={handleNext}  className='text-black cursor-pointer hover:text-yellow-400 hover:scale-110 transition-transform duration-200'><i className="fa-solid fa-arrow-right"></i></div>
        </div>
    )
}
    
export default Pageination