import React from 'react'
import { AppBar, Toolbar, Box, Button, useMediaQuery, IconButton, Menu, MenuItem } from '@mui/material'
import { display } from '@mui/system'
import { Link } from 'react-router-dom'
import { Menu as MenuIcon } from '@mui/icons-material'

const Navbar = () => {
    const isNonMobileDevice = useMediaQuery("(min-width: 1000px)")

    const [anchorEl, setAnchorEl] = React.useState(null);
    const open = Boolean(anchorEl)
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget)
    }
    const handleClose = () => {
        setAnchorEl(null);
    }

  return (
    <AppBar sx={{p: "0 5%", bgcolor: "#77bd43"}} >
        <Toolbar sx={{justifyContent:"space-between"}}>
            <h4>Ventanilla electrónica fake</h4>
            <Box sx={{display: "flex", alignItems:"center", gap:3}}>
                {isNonMobileDevice? <>
                    <Button><Link style={{textDecoration:"none"}} to={"/"}>Home</Link></Button>
                    <Button><Link style={{textDecoration:"none"}} to={"/login"}>Login</Link></Button>
                    </>
                    : <>
                        <IconButton 
                            sx={{color:"#fff"}}
                            id="basic-button"
                            aria-controls={open ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick}>
                             <MenuIcon/>
                        </IconButton>
                        <Menu
                                id="basic-menu"
                                anchorEl={anchorEl}
                                open={open}
                                onClose={handleClose}
                                MenuListProps={{
                                'aria-labelledby': 'basic-button',
                                }}
                            >
                                <MenuItem onClick={handleClose}><Link style={{textDecoration:"none", color: "#333"}} to={"/"}>Home</Link></MenuItem>
                                <MenuItem onClick={handleClose}><Link style={{textDecoration:"none", color: "#333"}} to={"/login"}>Login</Link></MenuItem>
                            </Menu>
                    </>
                }
            </Box>
        </Toolbar>
    </AppBar>
  )
}

export default Navbar