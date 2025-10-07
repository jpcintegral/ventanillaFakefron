import axios from "axios"

const API_URL = "http://localhost:4000/api/signin" 

class AuthService {
    login(username, password){
        return axios
            .post(API_URL, {
                'email' : username,
                'password': password
            })
            .then(response => {
                
                if(response.data.token){
                    localStorage.setItem("user", JSON.stringify(response.data))                    
                }

                return response.data.token
            })
    }

    getCurrentUser() {
        return JSON.parse(localStorage.getItem('user'));;
      }
}

export default new AuthService()