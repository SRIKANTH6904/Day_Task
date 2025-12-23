import { useState } from "react";

const HideandShow =(data)=>{

     const[hideshow,setHideShow]=useState(data)

    const hideshowing = ()=>{

        setHideShow(!hideshow)
    }
     
    return(
        <>
         <div className="bg-amber-700  p-10 flex justify-center items-center flex-col">
        <div className={hideshow?"bg-amber-300 w-50 h-50 p-5":"bg-red-700 w-50 h-50 p-5"} >
           {hideshow?"Yellow Box":"Red Box"}
        </div> 
          
        <button onClick={hideshowing} className={hideshow?"bg-red-700 w-20 p-1 mt-3 rounded":"bg-white text-black w-20 p-1 mt-3 rounded"}>{hideshow?"Hide":"Show"}</button>
        </div>     
        </>
    )

}
export default HideandShow;