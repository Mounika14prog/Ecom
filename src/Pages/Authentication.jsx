import { useState } from "react"
import { LoginForm } from "../Features/Authentication/LoginForm"
import { RegisterForm } from "../Features/Authentication/RegisterForm"

export const Authentication =()=>{
  let [ShowLogin ,setShowLogin] = useState(false)
    return(
        <>

        <section className="vh-100"  >
  <div className="container h-100">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-lg-12 col-xl-11">
        <div className="card text-black" >
          <div className="card-body p-md-5">
            <div className="row justify-content-center">


              <div className="justify-content-cente p-5">
                <button className="btn btn-outline-primary mx-3" onClick={()=>setShowLogin(false)}>SINGUP</button>
                <button className="btn btn-outline-primary mx-3" onClick={()=>setShowLogin(true)}>LOGIN</button>
              </div>
             
              {/* Registration component */}

                {/* <RegisterForm />  */}
                {/* <LoginForm /> */}

                {ShowLogin ? <LoginForm /> : <RegisterForm />}

                

              <div className="col-md-10 col-lg-6 col-xl-7 d-flex align-items-center order-1 order-lg-2">

                <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/draw1.webp"
                  className="img-fluid" alt="Sample image"/>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
        </>
    )
}