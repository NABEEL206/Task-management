import React from 'react'
import Header from '../../components/Header'
import './Register.css'

const Register = () => {
  return (
    <>
      <Header/>
      <div className='main'>
        <div>
          <img className='img' src="src/assets/IzoJRRY7HCrX-o8Q.jpg" alt="" />
        </div>
        <div className='form-main'>
          <form action="">
              <h1 className='heading'>Register</h1>
              <p>Welcome ! Sign in using your social<br></br><span id='id'>account or email to continue us</span></p>
                <div  className='logos' >
                 
                    <div className='icon'><a  href=''><i class="fa-brands fa-facebook"></i></a></div>
                    <div className='icon'><a href='' ><i class="fa-brands fa-apple"></i></a></div>
                    <div className='icon'><a href=''><i class="fa-brands fa-google"></i></a><br /></div>
                 
                </div>
              <div className='fields'>              
                  <input type="text" placeholder='    name'/><br />
    
                  <input type="text" placeholder='    Email' /><br />
                  <input type="password" placeholder='   password' /><br />
                  <button><b>Register</b></button>
              </div>
              
                            
          </form>
        </div>  
      </div>

    </>
  )
}

export default Register