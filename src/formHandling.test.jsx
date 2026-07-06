import { getByText, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FromHandeling from "./formHandling";
import { describe, expect } from "vitest";

describe('fromHandling Component', () => {
    // check input exist in componenet
    test('should render username input', () => {
        render(<FromHandeling/>)
        const usernameInput = screen.getByPlaceholderText('Enter username')
        console.log(usernameInput)
        expect(usernameInput).toBeInTheDocument()
    })

    test('should render password input',() => {
        render(<FromHandeling/>)
        const passwordInput = screen.getByPlaceholderText('Enter password')
        expect(passwordInput).toBeInTheDocument()

    })

    test('should render email input', () => {
        render(<FromHandeling />)
        const userEmailInput = screen.getByPlaceholderText('Enter Email Id')
        expect(userEmailInput).toBeInTheDocument()
     
    })


    test('should render counter selection',() => {
        render(<FromHandeling/>)
        const countrySelection = screen.getByRole('combobox')
        expect(countrySelection).toBeInTheDocument()
    })


    // button Disabled inially
    test('should submit button disabled inially',() => {
        render(<FromHandeling/>)
        const submitButton = screen.getByRole('button',{name : /submit/i})
        expect(submitButton).toBeDisabled()

    })


    // user should be type
    test("should allow the user to type a username", async() => {
        render(<FromHandeling />)
        const usernameInput = screen.getByPlaceholderText('Enter username')
        await userEvent.type(usernameInput, 'snehal')
    })

    test('email allowed to type', async() => {
        render(<FromHandeling/>)
        const EmailInput = screen.getByPlaceholderText('Enter Email Id')
        await userEvent.type(EmailInput, 'Snehal@gmail.com')
    })

    test('user Allowed to type Passowrd', async() => {
        render(<FromHandeling/>)
        const passwordInput = screen.getByPlaceholderText('Enter password')
        await userEvent.type(passwordInput, 'Snehal@123')
    })

    test("should allow the user to select a country" ,async() => {
        render(<FromHandeling/>)
        const selectCountry = screen.getByRole('combobox')
        await userEvent.selectOptions(selectCountry, 'India')
    })
    

    // Required Validation

    test('should show username required error' , async () => {
        render(<FromHandeling/>)
        const usernameInput = screen.getByPlaceholderText('Enter username')

        await userEvent.click(usernameInput)

        await userEvent.tab()

        expect(screen.getByText('Please enter username')).toBeInTheDocument()
    })

    test('should show password required error' , async () => {
        render(<FromHandeling/>)
        const passwordInput = screen.getByPlaceholderText('Enter password') 

        await userEvent.click(passwordInput)

        await userEvent.tab()

        expect(screen.getByText('Please enter password')).toBeInTheDocument()
    })

    test('should show email id required error' , async () => {
        render(<FromHandeling/>)
        const emailIdInput = screen.getByPlaceholderText('Enter Email Id')

        await userEvent.click(emailIdInput)

        await userEvent.tab()

        expect(screen.getByText('Please enter emailId')).toBeInTheDocument()
    })



    // On Submit
    test('Button should be Enabled when all the inputs are filled' ,async () => {
        render(<FromHandeling/>)
        const usernameInput = screen.getByPlaceholderText('Enter username') 
        const emailInput = screen.getByPlaceholderText('Enter Email Id') 
        const passwordInput = screen.getByPlaceholderText('Enter password') 
        const selectCountry = screen.getByRole('combobox') 

        const submitButon = screen.getByRole('button', {name : /submit/i})

        await userEvent.type(usernameInput,'Snehal')
        await userEvent.type(emailInput,'Snehal@gmail.com')
        await userEvent.type(passwordInput,'Snehal@123')
        await userEvent.selectOptions(selectCountry,'India')

        expect(submitButon).toBeEnabled()
    })


})