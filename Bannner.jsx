import _default from 'eslint-plugin-react-refresh'
import React from 'react'


function Banner() {
    return(
        <div className='h-[80vh] w-full bg-no-repeat bg-center bg-cover flex items-end' style={{backgroundImage:`url(https://www.redbrick.me/wp-content/uploads/2023/10/saw-x.jpg)`}}>
            {/* <h1>This is My Banner</h1> */}
       <div className=' text-bold text-3xl font-m bg-black/60 w-full text-center p-3 text-white'>Saw X</div>
        </div>
    )
    
}

export default Banner