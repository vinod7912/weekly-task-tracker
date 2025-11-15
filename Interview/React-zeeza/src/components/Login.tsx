import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Login = () => {
    const [username,setUsername]=useState<string>('');
    const [password,setPassword]=useState<string>('');
    const [latVal,setLatVal]=useState<number | null>(null)
    const [langVal,setLangtVal]=useState<number | null>(null)
    const [isLogin,setIsLogin]=useState<boolean>(false);
    const [errors,setErrors]=useState({
        username:'',
        password:''
    })
    const navigate=useNavigate()

    useEffect(()=>{
        navigator.geolocation.getCurrentPosition((pos)=>{
            console.log(pos.coords.latitude,pos.coords.longitude);
            setLatVal(pos.coords.latitude)
            setLangtVal(pos.coords.longitude)
        },
        (error)=>console.error("error getting location: ",error)
        )
    },[])

    const handleChnageUsername=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setUsername(e.target.value)
            if(errors.username){
                setErrors((prev)=>({...prev,username:''}))
            }
    }
    const handleChnagePassword=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setPassword(e.target.value)
            if(errors.password){
                setErrors((prev)=>({...prev,password:''}))
            }
    }

    const validateForm=()=>{
        const newErrors={username:'',password:''};
        let isValid = true;
        if(!username.trim()){
            newErrors.username = "username required*";
            isValid=false;
        }
        if (!password.trim()) {
            newErrors.password = "Password is required*";
            isValid = false;
          }
        setErrors(newErrors);
        return isValid;
    }

    const handleSubmitForm=(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault()
        if(!validateForm()){
            return;
        }
        const login={
            username,
            password,
            loginTimestamp: new Date().toISOString(),
            deviceDetails: navigator.userAgent,
            geoLocation:{latVal,langVal}
        }
        setIsLogin(true)
        if(isLogin===true){
            localStorage.setItem("loginDetails",JSON.stringify(login))
            navigate('/tasks')
        }else{
            console.error("something went wrong");
        }
        
    }
  return (
    <>
        <h1>Login Form</h1>
        <form onSubmit={handleSubmitForm} className='border border-sky-500 p-4 max-w-[450px] m-auto rounded-sm flex flex-col gap-4'>
            <div className='flex flex-col items-start w-full'>
                <label htmlFor="username">Username</label>
                <input type="text" 
                    name="username" 
                    id='username' 
                    value={username} 
                    onChange={handleChnageUsername}
                    className="border-1 rounded-md w-full p-1"
                />
                {errors.username && <p className='text-red-400 font-sm'>{errors.username}</p> }
            </div>
            <div className='flex flex-col items-start w-full'>
                <label htmlFor="password">Password</label>
                <input type="text" 
                    name="password" 
                    id='password' 
                    value={password}
                    onChange={handleChnagePassword}
                    className="border-1 rounded-md w-full p-1"
                />
                {errors.password && <p className='text-red-400 font-sm'>{errors.password}</p> }

            </div>
            <button type="submit" className='bg-blue-500 w-44 p-2 text-white font-medium rounded-md cursor-pointer'>Login</button>
        </form>
    </>
  )
}

export default Login