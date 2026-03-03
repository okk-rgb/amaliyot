import './Resetpassword.css'
import rimg from '../../assets/Verification.png'
import { Link, useNavigate } from 'react-router-dom'

const Resetpassword = () => {
  const navigate = useNavigate();

const reset = () => {
  alert("Password changed successfully!");
  navigate("/"); // redirect after alert
};
  return (
    <div className='container'>
      <div className="reset_wrapper">
        <div className="reset_txt">
          <h3>Reset Password?</h3>   
          <p>Enter New Password & Confirm Password to get inside</p>    

          <div className="first_input">
            <p>New Password</p>

            <input type="text" />
            </div> 
          <div className="first_input">
            <p>New Password</p>

            <input type="text" />

          </div>

          <button onClick={reset}>Change Password</button>

          <p>Return to <Link>Login</Link></p>
          </div>
        <div className="reset_img">
          <img src={rimg} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Resetpassword
