import { useState } from "react";

function FromHandeling(){
    const [emailId, setEmailId] = useState('')
    const [country, setCountry] = useState('')
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const [emailIdError, setEmailIdError] = useState('')
    const [countryError, setCountryError] = useState('')
    const [userNameError, setUseNameError] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const [valid, setValid] = useState(false)

    const countries = [
        { value: "India", label: "India" },
        { value: "america", label: "America" },
    ];

    function checkEmailIdValidation(value){
        value = value.trim()
       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(value == ''){
            setEmailIdError('Please enter emailId')
        }else{
           if(!emailRegex.test(value)){
            setEmailIdError('Please enter valid emailId')
           }
        }
    }

    function checkCountryValidation(value){
        value = value.trim()
        if(value == ''){
            setCountryError('Please select country')
        }
    }

    function checkUserNameValidation(value){
        value = value.trim()
        if(value == ''){
            setUseNameError('Please enter username')
        }else{
            for(var i in value){
                if(!(value[i] >= 'a' && value[i] <= 'z') && !(value[i] >= 'A' && value[i] <= 'Z')){
                    setUseNameError('Only letter are allowed')
                }
            }
        }
    }

    function checkPasswordValidation(value){
        value = value.trim()
        if(value == ''){
            setPasswordError('Please enter password')
        }
    }

    let isDisabled = username == '' || password == '' || emailId == '' || country == '' ?  true : false
    
    function submitForm(e){
        e.preventDefault();
        console.log('submit')
    }

    return(
        <div className="min-h-screen w-full flex flex-col items-center justify-center">
            <p className="text-3xl mb-8">Form Validation Using React Testing Library ⭐</p>
            <form onSubmit={submitForm} className="w-6/12">

                <div className="mb-2.5 flex flex-col">
                    <div className="flex flex-col mb-2.5">
                        <label htmlFor="EmailId" className="text-left mb-1.5">Email ID</label>
                        <input placeholder="Enter Email Id" className="h-10 p-5" value= {emailId} onChange={(e) => { setEmailId(e.target.value);  setEmailIdError('');}}  onBlur={(e) => checkEmailIdValidation(e.target.value)}></input>
                    </div>
                    <p className="text-red-700 text-left">{emailIdError}</p>
                </div>

                <div className="mb-2.5 flex flex-col">
                    <div className="flex flex-col mb-2.5">
                        <label htmlFor="Country" className="text-left mb-1.5">Country</label>
                        <select placeholder="select country" className="h-10" value= {country} onChange={(e) => { setCountry(e.target.value);  setCountryError('');}}  onBlur={(e) => checkCountryValidation(e.target.value)}>
                            <option value=''>select country</option>
                            {
                                countries.map((item,index) => (
                                    <option  key={item.value} value={item.value}>{item.label}</option>
                                ))
                            }
                        </select>
                    </div>
                    <p className="text-red-700 text-left">{countryError}</p>
                </div>


                <div className="mb-2.5 flex flex-col">
                    <div className="flex flex-col mb-2.5">
                        <label htmlFor="userName" className="text-left mb-1.5">Username</label>
                        <input placeholder="Enter username" className="h-10 p-5" value= {username} onChange={(e) => { setusername(e.target.value);  setUseNameError('');}}  onBlur={(e) => checkUserNameValidation(e.target.value)}></input>
                    </div>
                    <p className="text-red-700 text-left">{userNameError}</p>
                </div>

                <div className="mb-2.5 flex flex-col">
                    <div className="flex flex-col mb-2.5">
                        <label htmlFor="Password" className="text-left mb-1.5">Password</label>
                        <input placeholder="Enter password" className="h-10 p-5" value= {password} onChange={(e) => { setpassword(e.target.value);  setPasswordError('');}}  onBlur={(e) => checkPasswordValidation(e.target.value)}></input>
                    </div>
                    <p className="text-red-700 text-left">{passwordError}</p>
                </div>

                <button type="submit" className="border py-[10px] px-[30px] rounded-md" disabled={isDisabled}>Submit</button>
            </form>
        </div>
    )
}

export default FromHandeling;