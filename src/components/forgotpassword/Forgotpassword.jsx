import pimg from '../../assets/password.png'
import { Link, useNavigate } from 'react-router-dom'
import './Forgotpassword.css'

const Forgotpassword = () => {
  const navigate = useNavigate();
  return (
    <div className='container'>
      <div className="password_wrapper_o">
      <div className="password_text">

      <h2>Forgot password?</h2>
      <p>If you forgot your password, well, then we’ll email you instructions to reset your password.</p>

      <div className="input_pas">
        <p>Email Addres</p>
        <input type="text" />
      </div>

      <button onClick={() => navigate('/email-verification')}>Submit</button>

      <p>Return to <Link>Login</Link></p>

      </div>
      <div className="password_img">
        <img src={pimg} alt="" />
      </div>
      </div>
    </div>
  )
}

export default Forgotpassword
