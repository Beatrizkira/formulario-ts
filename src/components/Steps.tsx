import {AiOutlineUser, AiOutlineStar} from 'react-icons/ai'
import {FiSend} from 'react-icons/fi'
import './Steps.css'

const Steps = ({currentStep}: {currentStep: number}) => {
  return (
    <div className='steps'>
    <div className={`step ${currentStep === 0 ? 'step-active' : ''}`}>
        <AiOutlineUser />
      <p>Identificação</p>
    </div>
    <div className={`step ${currentStep === 1 ? 'step-active' : ''}`}>
        <AiOutlineStar />
      <p>Avaliação</p>
    </div>
    <div className={`step ${currentStep === 2 ? 'step-active' : ''}`}>
        <FiSend />
      <p>Envio</p>
    </div>
    </div>
  )
}

export default Steps