import { createContext } from "react"
import { Child } from "./Child"

export const dataContext = createContext()

export const Parent = ()=>{
    let data = 'Data UseContext'
    return(
     
     <dataContext.Provider value={data}>
          <center>
         <h1 className="text-danger">This is ParentData from <b className="text-primary">{data}</b></h1> 

        <Child  />
       </center>
     </dataContext.Provider>


    )
}





