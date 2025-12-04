
export default function QoutedByUser({userName,text,code, className}) {

    
  return (
    <div className= {`bg-amber-100/70 p-4 mb-3 ${className}`} >
        <h2 className="font-extrabold">{userName}</h2>
        <p>
            {text}
        </p>
        <div>
            <small className="text-[8px] text-gray-500">{code}</small>
        </div>
      
    </div>
  )
}
