import { Formik } from "formik";
import { useContext, useEffect } from "react";

import * as Yup from 'yup';
import { userContext } from "../context/UserContext";



export default function ContactsUsingFormik() {

    const {user,setUser} = useContext(userContext);

    useEffect(() => {
      setTimeout(()=>{
        setUser('Walid')
      },5000)
    }, [])
    
    

    const initvlaues = {
                userFav: '',
                userBio: '',
                userEmail: '',
                password: ''

            }


    const fromValidation = Yup.object().shape({
        userFav: Yup.string().required('Field is Required'),
        userBio: Yup.string().required('Field is Required').min(20,'Must be greater than 20 character').max(100,'too larag text'),
        userEmail: Yup.string().email('please provide valid mail').required('Field is Required'),
        password: Yup.string().min(6,'To short password').max(15,'To long password')
    })


    return <div className='container mx-auto py-6'>

        <div className="text-center mb-6">
        Hello, {user}
    </div>

        <Formik
            initialValues={initvlaues}

            validationSchema={fromValidation}

            onSubmit={(values,{setSubmitting})=>{

                setTimeout(() => {
                    console.log(values);

                    setSubmitting(false);
                }, 5000);
                
            }}
        >
            {({
                values,
                handleChange,
                handleSubmit,
                handleBlur,
                isSubmitting,
                errors,
                touched

            }) => (

                <form onSubmit={handleSubmit}>

                    <div className='mb-3'>
                        <label htmlFor="userProgramming" className='block'>My Fav programing</label>
                        <select name='userFav' value={values.userFav} onBlur={handleBlur} onChange={handleChange} className='broder block border-2 w-full rounded-sm px-2' id='userProgramming' >
                            <option value="js">JS</option>
                            <option value="php">PHP</option>
                            <option value="html">HTML</option>
                            <option value="python">Python</option>
                        </select>
                        {errors.userFav&&touched.userFav ? <span className="text-red-600">{errors.userFav}</span> : null}
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="userMail" className='block'>Email Address</label>
                        <input type="text" value={values.userEmail} onBlur={handleBlur} onChange={handleChange} name='userEmail' id='userMail' className='broder block border-2 w-full rounded-sm px-2' />
                        {errors.userEmail&&touched.userEmail ? <span className="text-red-600">{errors.userEmail}</span> : null}
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="userPass" className='block'>Password</label>
                        <input type="password" value={values.password} onBlur={handleBlur} onChange={handleChange} name='password' id='userPass' className='broder block border-2 w-full rounded-sm px-2' />
                        {errors.password&&touched.password ? <span className="text-red-600">{errors.password}</span> : null}
                    </div>

                    <div className='mb-3'>
                        <label htmlFor="userBio" className='block'>bio</label>
                        <textarea name='userBio' value={values.userBio} onBlur={handleBlur} onChange={handleChange} className='broder block border-2 w-full rounded-sm px-2' id='userBio' />
                        {errors.userBio&&touched.userBio ? <span className="text-red-600">{errors.userBio}</span> : null}
                    </div>


                    <div className='mb-3'>
                        <button type='submit' className='bg-amber-200 px-2 rounded-lg cursor-pointer' disabled={isSubmitting} >{isSubmitting?'proceessing ...':'Save data'}</button>
                    </div>


                </form>

            )}

        </Formik>





    </div>
}
