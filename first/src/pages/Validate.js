import React, {useState} from 'react'

const Validate = () => {

    const [form, setForm] = useState({
            username:"",
            email:"",
            password:"",
        })
    
    const [error, setError] = useState({})

    const validation = () =>{
        const newError = {}
        if(!form.username) newError.username = "invalid Username";
        if(!form.email) newError.email = "invalid Email";
        else
        if(!/\S+@\S+\.\S+/.test(form.email)) newError.email = "Missing error";

        if(!form.password) newError.password = "invalid Password";
        else{
        if(form.password.length<6) newError.password = "Must have atleast 6 Charactors";
        if(!/[a-z]/.test(form.password)) newError.password = "Must contain a Lowercase charactor";
        if(!/[A-Z]/.test(form.password)) newError.password = "Must contain a Uppercase charactor";
        if(!/[!@#$%&*?]/.test(form.password)) newError.password = "Must contain a specical charactor";
        }

        return newError;
    }

    const handleChange = (a) =>{
        const {name, value} = a.target;
        setForm({
            ...form,
            [name]:value,
        })
    }

    const handleSubmit = (b) => {
        b.preventDefault();
        const validationError = validation();
        
        if(Object.keys(validationError).length === 0){
            console.log("User valid", form)
            setForm({
                username:"",
                email:"",
                password:"",
            })
            setError({});
        }else{
            setError(validationError)
        }
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit} className='border border-dark col-6 m-4 p-2'>
            <div>
                <label className='col-3 fw-bold'>Username:</label>
                <input type="text" name="username" onChange={handleChange} value={form.username} className='col-6'/>
                {error.username && <p className='text-danger ps-5'>{error.username}</p>}
            </div>

            <div>
                <label className='col-3 fw-bold'>Email:</label>
                <input type="email" name="email" onChange={handleChange} value={form.email} className='col-6'/>
                {error.email && <p className='text-danger ps-5'>{error.email}</p>}
            </div>

            <div>
                <label className='col-3 fw-bold'>Password:</label>
                <input type="password" name="password" onChange={handleChange} value={form.password} className='col-6'/>
                {error.password && <p className='text-danger ps-5'>{error.password}</p>}
            </div>

            <div className='text-center'>
                <button type="submit" className='btn btn-primary'>Submit</button>
            </div>
        </form>
    </div>
  )
}
export default Validate