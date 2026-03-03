import { useNavigate } from 'react-router-dom'
import vimg from '../../assets/Verification.png'
import './Verification.css'


const Verification = () => {
  const navigate  = useNavigate();
  return (
    <div className='ccontainer'>
      <div className="verifcation_wrapper">
        <div className="verif_txt">
          <h3>Email OTP Verification</h3>
          <p>OTP sent to your Email Address ending ******doe@example.com</p>
          <div className="cards">
            <div className="first">8</div>
            <div className="first">1</div>
            <div className="first">0</div>
            <div className="first">5</div>
          </div>

          <p>Didn't get the OTP? Resend OTP </p>

          <button onClick={() => navigate('/reset-password')} className='btn' >
            Verify & Proceed
          </button>
        </div>
        <div className="verif_img">
          <img src={vimg} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Verification
