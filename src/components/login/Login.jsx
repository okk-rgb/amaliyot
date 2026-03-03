import { MdOutlineMail } from 'react-icons/md'
import limg from '../../assets/login.png' 
import loimg from '../../assets/login2.png' 
import { FaRegEyeSlash } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import './Login.css'
const Login = () => {

  const navigate = useNavigate();

  return (
    <div className='container'>
      <div className="login_wrap">
      <div className="login_wrapper">
        <div className="main_img"><img src={limg} alt="" /></div>
        <h1>Sign In</h1>
        <p>Access the Dreamspos panel using your email and passcode.</p>

        <p>Email</p>
        <div className="email_input">
          <input type="text" />
          <MdOutlineMail />
        </div>

        <p>Password</p>
        <div className="password_input">
          <input type="text" />
          <FaRegEyeSlash />
        </div>

        <label className="remember_wrapper">
          <input type="checkbox" />
          <span className="remember_text"></span>
        Remember Me
        </label>


        <div className="password_link">
          <Link to={'/password-fix'}>Forgot password?</Link>
        </div>

        <div className="sign_in-button">
          <button onClick={() => navigate('/cards')}>Sign in</button>
        </div>

        <p>New on our platform? <Link>Create an account</Link></p>

      </div>
      <div className="img_wrapper">
        <img src={loimg} alt="" />
      </div>
      </div>
    </div>
  )
}

export default Login
