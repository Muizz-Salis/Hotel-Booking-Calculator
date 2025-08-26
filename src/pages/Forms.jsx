import React, { useState } from 'react'
import {useFormik} from 'formik'
import * as Yup from 'yup'
import {useNavigate } from 'react-router-dom'



const Forms = () => {

    const [FormData, setFormData] = useState([])
    const navigate = useNavigate()

    const formik = useFormik({
        initialValues:{
            firstName:"",
            lastName:"",
            email:"",
            password:""
        },
        onSubmit: values => {
            try {
                // Get existing data from localStorage
                const existingData = JSON.parse(localStorage.getItem('details')) || []
                // Add new form values to existing data
                const updatedData = [...existingData, values]
                // Update state
                setFormData(updatedData) 
                // Save to localStorage
                localStorage.setItem('details', JSON.stringify(updatedData))
                
                console.log('New user added:', values);
                console.log('All users:', updatedData);
                console.log(`Total users: ${updatedData.length}`);
                
                // Reset form after successful submission
                formik.resetForm()
                navigate('/signin')
                
            } catch (error) {
                console.error('Error saving to localStorage:', error)
                // alert('Error creating account. Please try again.')
            }
        },

    validationSchema: Yup.object({
            firstName:Yup.string().required("first name is required"),
            lastName:Yup.string().required("last name is required"),
            email:Yup.string().email("Invalid email").required("email is required"),
            password:Yup.string().required("password is required").min(6,"Minimum of 6 characters")
    })


    })
    console.log(formik.errors)
    

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className='text-3xl font-bold text-gray-800 mb-2'>Create Account</h1>
          <p className="text-gray-600">Join us today and get started</p>
        </div>
        
        <form className="space-y-6" onSubmit={formik.handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
            <input 
              type="text" 
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
              name="firstName"
              placeholder="Enter your first name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none"
            />
          {
            formik.touched.firstName?<span className='text-red-700 font-bold'>{formik.errors.firstName}</span>:null
          }
          </div>


          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
            <input 
              type="text" 
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
              name="lastName"
              placeholder="Enter your last name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none"
            />
            {
            formik.touched.lastName?<span className='text-red-700 font-bold'>{formik.errors.lastName}</span>:null
          }
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            <input 
              type="email" 
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              name="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none"
            />
            {
            formik.touched.email?<span className='text-red-700 font-bold'>{formik.errors.email}</span>:null
          }
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input 
              type="password"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              name="password"
              placeholder="Create a secure password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 outline-none"
            />
            {
            formik.touched.password?<span className='text-red-700 font-bold'>{formik.errors.password}</span>:null
          }
          </div>
          
          <button 
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition duration-200 shadow-lg"
          >
            Create Account
          </button>
          
          <div className="text-center">
            <p className="text-gray-600">
              Already have an account? 
              <a href="#" className="text-blue-600 hover:text-blue-700 font-medium ml-1">Sign in</a>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Forms