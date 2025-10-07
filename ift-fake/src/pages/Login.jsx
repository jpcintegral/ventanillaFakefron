import React, { useState } from 'react'
import { Button, Card, CardContent, CardMedia, TextField, Typography } from '@mui/material' 
import LogoIFT from '../assets/images/LogoVentanilla-color.png'
import axios from 'axios'
import AuthService from '../services/auth.service' 



const Login = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    

    const openInNewTab = (url, token) => {

        var myHeaders = new Headers()

        myHeaders.append('Authorization', 
        `Bearer: ${token}`)

        myHeaders.append('Access-Control-Allow-Origin', '*')
        myHeaders.append('Referrer-Policy', 'strict-origin-when-cross-origin')


        var requestOptions = {
            method: 'GET',
            headers: myHeaders,
            redirect: 'follow',
            mode: 'no-cors'
          }

        //console.log(url)
        
        fetch(url, requestOptions)
            .then((response) => {
                
                
                //var _url = window.URL.createObjectURL(response.blob())
                url += `k=${token}`
                console.log(url)
                window.open(url, "_blank").focus()
                //window.location.href ="http://192.168.50.101:3000/"
            })
            .catch((err) => {
                console.log("**********************")
                console.log(err)
            })       
    }

    const Auth =  () => {
    
        AuthService.login(email, password)
            .then(
                response => {
                    console.log(response)

                    //const snii = openInNewTab('http://192.168.50.101:3000/', response)

                    const snii = openInNewTab('http://localhost:3000/?', response)

                    
                },
                error => {
                    console.log(error)
                }
            )
    }

  return (
    <Card 
        sx={{py:4, p:3, maxWidth: "550px", margin:"50px auto", display:"flex", flexDirection:"column", gap:4, borderRadius:"15px"}} 
        elevation={10}>        
        <CardContent sx={{m:0}}>
            <Typography gutterBottom variant='h4' component="div" sx={{m:0, textAlign:"center"}}>
                Login
            </Typography>
            
        </CardContent>
        <TextField id='outlined-basic' label="Usuario" variant="outlined" type={"email"} value={email} onChange={(e) => setEmail(e.target.value)}/>
        <TextField id='outlined-basic' label="Contraseña" variant="outlined" type={"password"} value={password} onChange={(e) => setPassword(e.target.value)}/>
        <Button variant='contained' onClick={() => Auth()}>Ingresar</Button>
    </Card>
  )
}

export default Login