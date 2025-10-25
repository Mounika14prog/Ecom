import { useContext } from "react"
import { dataContext } from "./Parent"

export const SubChild = ( )=>{
    let data = useContext(dataContext)
    return(
        <>
        <h1 className="text-secondary">This is SubChild Data From <b className="text-primary">{data}</b></h1>
        </>
    )
}