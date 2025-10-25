import { useContext } from "react"
import { SubChild } from "./SubChild"
import { dataContext } from "./Parent"
 

export const Child = ( )=>{
 let childData = useContext(dataContext)
    return(
        <>
        <h1 className="text-warning">This is Child Data From <b className="text-primary">{childData}</b></h1>
        <SubChild  />
        </>
    )
}