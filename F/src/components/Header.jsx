import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    AppBar,
    Toolbar,
    Typography,
    Box,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
    useTheme,
    alpha,
    Grow,
    ListItemIcon,
    ListItemText,
} from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';
import logo from '../assets/koel_logo.png';

const Header = ({ username }) => {
    const navigate = useNavigate();
    const theme = useTheme(); 
    const [anchorEl, setAnchorEl] = useState(null);
    const isMenuOpen = Boolean(anchorEl);

    const handleAvatarClick = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = async () => {
        try {
            await fetch('http://localhost:8000/logout', {
                method: 'POST',
                credentials: 'include',
            });
        } catch (err) {
            console.error('Logout failed:', err);
        } finally {
            handleMenuClose();
            const redirectUrl = encodeURIComponent(window.location.href);
            window.location.href = `http://localhost:3000/login?redirect=${redirectUrl}`;
        }
    };

    return (
        <>
            <style>
                {`
          .header-logo {
            height: 40px;
            object-fit: contain;
          }
          @media (max-width: 600px) {
            .header-logo {
              height: 32px;
            }
          }
        `}
            </style>

            <AppBar
                position="sticky"
                className="header"
                sx={{
                    backgroundColor: '#ffffff',
                    boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                }}
            >
                <Toolbar sx={{ justifyContent: 'space-between', minHeight: '60px !important' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <img src={logo} alt="Koel Logo" className="header-logo" />
                        <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#009688', ml: 3 }}>
                            Reliability Dashboard
                        </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <IconButton
                            onClick={handleAvatarClick}
                            sx={{
                                p: 0,
                                ml: 2,
                                '&:hover': { transform: 'scale(1.05)' },
                            }}
                        >
                            <Avatar
                                sx={{
                                    background: 'linear-gradient(135deg, #19988b, #147a6f)',
                                    width: 44,
                                    height: 44,
                                    border: `2px solid ${theme.palette.background.paper}`,
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                                    fontWeight: 'bold',
                                }}
                            >
                                {username ? username[0].toUpperCase() : 'A'}
                            </Avatar>
                        </IconButton>

                        <Menu
                            anchorEl={anchorEl}
                            open={isMenuOpen}
                            onClose={handleMenuClose}
                            TransitionComponent={Grow}
                            TransitionProps={{ timeout: 200 }}
                            PaperProps={{
                                elevation: 0,
                                sx: {
                                    overflow: 'visible',
                                    filter: 'drop-shadow(0px 8px 32px rgba(0,0,0,0.12))',
                                    mt: 2,
                                    minWidth: 220,
                                    borderRadius: 4,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    '&:before': {
                                        content: '""', display: 'block', position: 'absolute',
                                        top: 0, right: 16, width: 12, height: 12,
                                        bgcolor: 'background.paper',
                                        border: '1px solid',
                                        borderColor: 'divider',
                                        borderBottom: 'none',
                                        borderRight: 'none',
                                        transform: 'translateY(-50%) rotate(45deg)',
                                        zIndex: 0,
                                    },
                                },
                            }}
                            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        >
                            <Box sx={{ px: 2.5, py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                                    {username || 'User'}
                                </Typography>
                            </Box>
                            <MenuItem
                                onClick={handleLogout}
                                sx={{
                                    py: 1.5,
                                    px: 2.5,
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                        backgroundColor: alpha(theme.palette.error.main, 0.08),
                                        color: 'error.main',
                                        '& .MuiListItemIcon-root': {
                                            color: 'error.main',
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon>
                                    <LogoutIcon fontSize="small" />
                                </ListItemIcon>
                                <ListItemText primary="Logout" />
                            </MenuItem>
                        </Menu>
                    </Box>
                </Toolbar>
            </AppBar>
        </>
    );
};

export default Header;