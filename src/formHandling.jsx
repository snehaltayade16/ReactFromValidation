import { useState } from "react";

function FromHandeling(){
    const [emailId, setEmailId] = useState('')
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const [emailIdError, setEmailIdError] = useState('')
    const [userNameError, setUseNameError] = useState('')
    const [passwordError, setPasswordError] = useState('')

    const [valid, setValid] = useState(false)

    function checkEmailIdValidation(value){
        value = value.trim()
       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(value == ''){
            setEmailIdError('Please enter emailId')
        }else{
           if(emailRegex.test(value)){
            setEmailIdError('Please enter valid emailId')
           }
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

    let isDisabled = username == '' || password == '' || emailId == '' ?  true : false
    
    function submitForm(e){
        e.preventDefault();
        console.log('submit')
    }

    return(
        <form onSubmit={submitForm}>
            <div className="mb-2.5">
                <label htmlFor="EmailId">Email ID</label>
                <input placeholder="Enter Email Id" value= {emailId} onChange={(e) => { setEmailId(e.target.value);  setEmailIdError('');}}  onBlur={(e) => checkEmailIdValidation(e.target.value)}></input>
                <p className="text-red-700">{emailIdError}</p>
            </div>
            <div className="mb-2.5">
                <label htmlFor="userName">Username</label>
                <input placeholder="Enter username" value= {username} onChange={(e) => { setusername(e.target.value);  setUseNameError('');}}  onBlur={(e) => checkUserNameValidation(e.target.value)}></input>
                <p className="text-red-700">{userNameError}</p>
            </div>
             <div className="mb-2.5">
                <label htmlFor="Password">Password</label>
                <input placeholder="Enter password" value= {password} onChange={(e) => { setpassword(e.target.value);  setPasswordError('');}}  onBlur={(e) => checkPasswordValidation(e.target.value)}></input>
                <p className="text-red-700">{passwordError}</p>
            </div>
            <button type="submit" className="border" disabled={isDisabled}>Submit</button>
        </form>
    )
}

export default FromHandeling;