import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { Icon, Stack } from '@mui/material';
import { isMobile } from 'react-device-detect';
import moment from 'moment';
import { useNavigate } from 'react-router';
import { Colors } from '../utils/styles';

const contents = [
    {
        label: 'To-Do List',
        icon: 'checklist',
        page: 'todolist',
        navigate: '/'
    },
    {
        label: 'Sticky Notes',
        icon: 'sticky_note_2',
        page: 'stickynote',
        navigate: '/sticky-notes'
    },
]

const SideContent = (props: { page: string; navigate: any; onLogout: any }) => (
    <div>
        <Stack direction={'column'} spacing={5} width={'100%'} alignItems={'center'} padding={3}>
            <img alt={'logo'} src={'/public/images/logo.png'} style={{ width: '80%', aspectRatio: 1, height: 'auto', objectFit: 'contain' }} />
        </Stack>
        <Divider />
        <List sx={{ paddingX: 1 }}>
            {
                contents.map((item, index) => (
                    <ListItem
                        key={index}
                        disablePadding
                        sx={{
                            backgroundColor: props.page === item.page ? Colors.MAIN : '#fff',
                            borderRadius: 3,
                            marginBottom: 1
                        }}
                    >
                        <ListItemButton onClick={() => props.navigate(item.navigate)}>
                            <ListItemIcon>
                                <Icon sx={{ color: props.page === item.page ? '#fff' : Colors.SECONDARY }}>{item.icon}</Icon>
                            </ListItemIcon>
                            <ListItemText
                                sx={{ color: props.page === item.page ? '#fff' : Colors.SECONDARY }}
                                primary={item.label}
                            />
                        </ListItemButton>
                    </ListItem>
                ))
            }
        </List>
    </div>
);

const drawerWidth = 240;
export const SideBar = (props: { window?: any; page: string; title: string }) => {
    const [mobileOpen, setMobileOpen] = React.useState(false);
    const [isClosing, setClosing] = React.useState(false);
    const [isLogout, setLogout] = React.useState(false);
    const navigate = useNavigate()

    const handleDrawerClose = () => {
        setClosing(true);
        setMobileOpen(false);
    };

    const handleDrawerTransitionEnd = () => {
        setClosing(false);
    };

    const handleDrawerToggle = () => {
        if (!isClosing) {
            setMobileOpen(!mobileOpen);
        }
    };

    const onLogout = React.useCallback(() => {
        setLogout(true)
    }, [isLogout])

    const container = props.window !== undefined ? () => props.window().document.body : undefined;

    return (
        <Box sx={{ display: 'flex' }}>
            <CssBaseline />
            <AppBar
                position="fixed"
                color='primary'
                sx={{
                    boxShadow: 'none',
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    ml: { sm: `${drawerWidth}px` },
                }}
            >
                {
                    isMobile ?
                        <Toolbar>
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={handleDrawerToggle}
                                sx={{ mr: 2, display: { sm: 'none' } }}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Typography variant="h6" noWrap component="div">
                                {props.title}
                            </Typography>
                        </Toolbar>
                        :
                        <Toolbar>
                            <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} width={'100%'}>
                                <Typography variant="h6" noWrap component="div">
                                    {props.title}
                                </Typography>
                                <Typography variant="body1" noWrap component="div">
                                    {moment().format('dddd, DD MMM YYYY')}
                                </Typography>
                            </Stack>
                        </Toolbar>
                }
            </AppBar>
            <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
                <Drawer
                    container={container}
                    variant="temporary"
                    open={mobileOpen}
                    onTransitionEnd={handleDrawerTransitionEnd}
                    onClose={handleDrawerClose}
                    ModalProps={{
                        keepMounted: true,
                    }}
                    sx={{
                        display: { xs: 'block', sm: 'none' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                >
                    <SideContent page={props.page} navigate={navigate} onLogout={onLogout} />
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: 'none', sm: 'block' },
                        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                    }}
                    open
                >
                    <SideContent page={props.page} navigate={navigate} onLogout={onLogout} />
                </Drawer>
            </Box>
        </Box>
    );
}
