import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import './form.css'
import Toast from './Toast';

const Form = () => {

const [showSuccess, setShowSuccess] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = (data) => {
        setShowSuccess(true);
  
  setTimeout(() => setShowSuccess(false), 5000);
    }
    return (
        <div className="form-container">
    {showSuccess && <Toast />}
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className='header'>
                <h1>Contact Us</h1>
            </div>
            <div className='name-lastname'>
                <div className='f-name' >
                    <label htmlFor="firstName">FirstName *</label>
                    <input id='firstName' {...register("firstName", { required: "The field is required", minLength: 4 })} />


                </div>

                <div className='l-name'>
                    <label htmlFor="lastName">LastName *</label>
                    <input id='lastName' {...register("lastName", { required: "The field is required", minLength: 4 })} />

                </div>
               
                    {errors.firstName && <p className='error'>{errors.firstName.message}</p>}
                    {errors.lastName && <p className='error'>{errors.lastName.message}</p>}
             
            </div>
            <div className='email'>
                <label htmlFor="email">E-mail Address *</label>
                <input id='email' {...register("email", { 
                    required: "Please enter a valid email address",
                    pattern: { value: /^\S+@\S+\.\S+$/, message: "Please enter a valid email address" }
                })} />
                {errors.email && <p className='error'>{errors.email.message}</p>}
            </div>

            <div className='query-type'>
                <label htmlFor="queryType">Query Type *</label>
                <div className='q-option'>
                    <div >
                        <input type='radio' id='queryType1' value="general" {...register("queryType", { required: "Please select a query type" })} />
                        <label htmlFor="queryType1">General Enquiry</label>
                    </div>
                    <div>
                        <input type='radio' id='queryType2' value="support" {...register("queryType", { required: "Please select a query type" })} />
                        <label htmlFor="queryType2">Support Enquiry</label>
                    </div>

                </div>
                {errors.queryType && <p className='error'>{errors.queryType.message}</p>}
            </div>
            <div className='message'>
                <label htmlFor="text">Message *</label>
                <textarea defaultValue="" id='text' {...register("text", { required: "The field is required" })} />
                {errors.text && <p className='error'>{errors.text.message}</p>}
            </div>

            <div>
                <div >
                    <input
                        type="checkbox"
                        id="consent"
                        {...register("consent", {
                            required: "To submit this form, please consent to being contacted"
                        })}
                    />
                    <label htmlFor="consent">
                        I consent to being contacted by the team *
                    </label>
                </div>


                {errors.consent && (
                    <p className='error'>
                        {errors.consent.message}
                    </p>
                )}
            </div>
            <input className='submit' type="submit" value="Submit" />
            
                    

            
        </form>
        
 </div>


    )
}

export default Form