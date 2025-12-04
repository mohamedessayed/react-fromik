import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'

export default function Loading() {
  return (
    <div className='text-center'>

        
        <div className='mt-3'>
          <FontAwesomeIcon icon={faSpinner}  className=' fa-3x fa-spin'/>
        </div>

        <p className='fa-fade font-bold'>
          screen is Loading Please wait
        </p>
      
    </div>
  )
}
