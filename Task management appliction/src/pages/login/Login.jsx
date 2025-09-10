import React from 'react'
import Header from '../../components/Header'
import './Login.css'

const Login = () => {
  return (
    <div>
      <Header/>
      <div className='main'>
        <div>
          <img className='img' src="src/assets/IzoJRRY7HCrX-o8Q.jpg" alt="" />
        </div>
        <div className='form-main'>
          <form action="">
              <h1 className='heading'>Login</h1>
              <p>Welcome back! Sign in your<br></br><span id='id'>social account or email to continue us</span></p>
                <div  className='logos' >
                 
                    <div className='icon'><a  href=''><i class="fa-brands fa-facebook"></i></a></div>
                    <div className='icon'><a href='' ><i class="fa-brands fa-apple"></i></a></div>
                    <div className='icon'><a href=''><i class="fa-brands fa-google"></i></a><br /></div>
                 
                </div>
              <div className='fields'>                  
                  <input type="text" placeholder='    Email' /><br />
                  <input type="password" placeholder='   password' /><br />
                  <button><b>Login</b></button>
              </div>
              
                            
          </form>
        </div>  
      </div>
      
    </div>
  )
}

export default Login