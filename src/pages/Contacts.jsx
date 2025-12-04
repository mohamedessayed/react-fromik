import React, { useState } from 'react'

export default function Contacts() {

    const [laoding,setLoading] = useState(false)

    const [inputs, setInputs] = useState({
        userFav:'',
        userBio:'',
        userEmail:'',
        password:''

    })


    const handleChange = (e) => {
        const name = e.target.name;
        const value =  e.target.value;
        

        setInputs(values => ({...values,[name]:value}))
    }

    

    const handleSumit = (e) => {
        e.preventDefault();

        setLoading(true);

        setTimeout(()=>{
            console.log(inputs);
        

        // call API using POST method

        fetch('URL',{
            method:'POST',
            headers:{
                'Athrorizetion':'Berar '
            },
            body: JSON.stringify(inputs)
        })
        .then((res)=> res.json())
        .then((data) =>{

        })

        setLoading(false);

        },10000)


    }
  return <div className='container mx-auto py-6'>

    <form onSubmit={handleSumit}>

        <div className='mb-3'>
            <label htmlFor="userProgramming" className='block'>My Fav programing</label>
            <select name='userFav' value={inputs?.userFav} onChange={handleChange} className='broder block border-2 w-full rounded-sm px-2' id='userProgramming' >
                <option value="js">JS</option>
                <option value="php">PHP</option>
                <option value="html">HTML</option>
                <option value="python">Python</option>
            </select>
        </div>

        <div className='mb-3'>
            <label htmlFor="userMail" className='block'>Email Address</label>
            <input type="email" name='userEmail' value={inputs?.userEmail} onChange={handleChange}  id='userMail' className='broder block border-2 w-full rounded-sm px-2' />
        </div>

        <div className='mb-3'>
            <label htmlFor="userPass" className='block'>Password</label>
            <input type="password" name='password' value={inputs?.password} onChange={handleChange}  id='userPass' className='broder block border-2 w-full rounded-sm px-2' />
        </div>

        <div className='mb-3'>
            <label htmlFor="userBio" className='block'>bio</label>
            <textarea name='userBio' value={inputs?.userBio} onChange={handleChange} className='broder block border-2 w-full rounded-sm px-2' id='userBio' />
        </div>


        <div className='mb-3'>
            <button type='submit' className='bg-amber-200 px-2 rounded-lg cursor-pointer' disabled={laoding}>{laoding ? 'loading ....':'Save data'}</button>
        </div>


    </form>



  </div>
}
