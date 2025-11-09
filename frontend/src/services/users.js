import { BASE_URL } from './config'
import axios from 'axios'


export async function findUserByCredentials(cred) {
    // cred object {email, passwd}
    const url = BASE_URL + "/users/authenticate"
    const response = await axios.post(url, cred)
    if(response.status === 200) {
        const resp = response.data
        if(resp.status === 'success')
            return resp.data
        throw new Error("Error: " + resp.error)
    }
    return new Error(`Error Status: ${response.status}`)
}

export async function registerUser(user) {
    // user object {firstName, lastName, email, password, confirmPassword, phoneno, address}
    const url = BASE_URL + "/users"
    const response = await axios.post(url, user)
    if(response.status === 200) {
        const resp = response.data
        if(resp.status === 'success')
            return resp.data
        throw new Error("Error: " + resp.error)
    }
    return new Error(`Error Status: ${response.status}`)
}