import { useState } from "react";
import HideandShow from "./HideandShow";

const ThemeChange = ()=>{
    

    const [them,setTheme]=useState() 
    const[Show,setShow]=useState()
     
   const themeChangeing = ()=>{
       
        setTheme(!them)
    } 

     const hideShowHandler =() =>{

        setShow(!Show)
    }

    return(<>
    
    <div className={them?"bg-gray-900 flex  text-white justify-between p-5 items-center":"bg-white text-black flex justify-between p-5 items-center"}>
        <div className="text-white text-3xl">
            Logo
        </div>
        <div className=" flex gap-5">
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Contact</a>
        </div>
        <button onClick={themeChangeing} className={them?"bg-white text-black w-20 p-2 rounded":"bg-gray-950 text-white w-20 p-2 rounded"}>{them?"dark":"light" }</button>

    </div>

    < HideandShow  data={!Show} onToggle={hideShowHandler} />


     </>)

}

export default ThemeChange;