import { Autocomplete, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Icon, IconButton, MenuItem, Select, Slide, Stack, TextField, Typography } from "@mui/material";
import type { TransitionProps } from "@mui/material/transitions";
import React from "react";
import { isMobile } from "react-device-detect";
import { toast } from "react-toastify";
import moment from "moment";
import type { IMember, ITask } from "../interfaces";
import { Colors } from "../utils/styles";
import axios from 'axios'
import { HashLoader } from 'react-spinners'
import { MobileDatePicker } from "@mui/x-date-pickers";
import { useDispatch, useSelector } from "react-redux";
import { fetchTaskData } from "../stores/reducers/task";
import type { RootState } from "../stores/rootReducer";

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const priorities = [
    { type: 'normal', color: Colors.PRIMARY },
    { type: 'high', color: Colors.WARNING },
]

export const TaskDetailDialog = (props: { isOpen: boolean; onClose: any; data: ITask; onFinish: any, type: string }) => {
    const dispatch = useDispatch()
    const TaskRedux = useSelector((state: RootState) => state.task_data.listTask)
    const [isReady, setReady] = React.useState(false);
    const [isLoading, setLoading] = React.useState(false)
    const [title, setTitle] = React.useState('')
    const [desc, setDesc] = React.useState('')
    const [dueDate, setDueDate] = React.useState<any>(moment())
    const [memberData, setMemberData] = React.useState<any[]>([]);
    const [isMemberOpen, setMemberOpen] = React.useState(false);
    const [isMemberLoading, setMemberLoading] = React.useState(true);
    const [members, setMembers] = React.useState<any[]>([]);
    const [priority, setPriority] = React.useState('normal')

    const onClose = () => {
        props.onClose()
        setMemberData([])
        setMembers([])
        setTitle('')
        setDesc('')
        setPriority('normal')
    }

    const GetMembers = async () => {
        setMemberOpen(true)
        if (memberData.length === 0) {
            setMemberLoading(true)
            try {
                const result = await axios.get('/api/users/q?ageGT=30&ageLT=40')
                setMemberData(result.data)
            } catch (error) {
                console.log(error)
            }
            setMemberLoading(false)
        }
    }

    const onSave = async (value: string) => {
        setLoading(true)
        try {
            const newMemberValue = members.map((item: IMember) => {
                return ({
                    id: item.id,
                    first_name: item.first_name,
                    last_name: item.last_name,
                    avatar: item.avatar
                })
            })

            const data = {
                id: moment().format('x'),
                title: title,
                description: desc,
                isCompleted: value === 'complete',
                createdAt: moment().format('DD-MMM-YYYY HH:mm'),
                dueDate: moment(dueDate).format('DD-MMM-YYYY HH:mm'),
                priority: priority,
                workers: newMemberValue
            }
            if (props.type === 'add') {
                dispatch(fetchTaskData([...TaskRedux, data]))
                onClose()
                toast.success('Task added successfully!')
                props.onFinish([...TaskRedux, data])
            } else {
                const updated = TaskRedux.map((item) =>
                    item.id === props.data.id ? { ...item, ...data } : item
                );
                dispatch(fetchTaskData(updated))
                onClose()
                toast.success('Task updated successfully!')
                props.onFinish(updated)
            }
        } catch (error) {
            console.log(error)
            toast.error('an error occurred!')
        }
        setLoading(false)
    }

    const onDelete = () => {
        const deleted = TaskRedux.filter((item) => item.id !== props.data.id)
        dispatch(fetchTaskData(deleted))
        onClose()
        toast.success('Task deleted successfully!')
        props.onFinish(deleted)
    }

    const handleAddMembers = React.useCallback((e: any, value: any) => {
        setMembers((prev) => {
            const result = prev.some((u) => u.id === value.id);
            return result ? prev : [...prev, value];
        });
    }, [members]);

    const handleRemoveMember = React.useCallback((value: any) => {
        const result = members.filter((item: IMember) => item.id !== value)
        setMembers(result);
    }, [members]);

    const Initial = () => {
        const data = props.data as ITask
        setTitle(data.title)
        setDesc(data.description)
        setPriority(data.priority)
        setDueDate(moment(data.dueDate))
        setMembers(data.workers)
    }

    React.useEffect(() => {
        if (props.isOpen === true) {
            if (props.type === 'update') {
                setReady(false)
                Initial()
                setReady(true)
            }
        }
    }, [props.isOpen])

    return (
        <React.Fragment>
            {
                props.isOpen === true ?
                    <Dialog
                        open={props.isOpen}
                        onClose={onClose}
                        keepMounted
                        disableScrollLock
                        slots={{
                            transition: Transition
                        }}
                        slotProps={{
                            paper: {
                                sx: {
                                    width: '100%',
                                    maxWidth: isMobile ? '100vw' : '30vw',
                                    borderRadius: 5,
                                }
                            },
                        }}
                    >
                        <DialogTitle>
                            {
                                props.type === 'add' ? <p>Add Task</p>
                                    :
                                    <div className="flex flex-row items-center justify-between">
                                        <p>Detail Task</p>
                                        <Button
                                            color={'success'}
                                            size={'medium'}
                                            disabled={props.data.isCompleted}
                                            sx={{ borderRadius: 2, color: '#fff', textTransform: 'capitalize' }}
                                            variant={'contained'}
                                            onClick={() => onSave('complete')}
                                            startIcon={(<Icon fontSize={'small'} sx={{ color: '#fff' }}>check_circle_outline</Icon>)}
                                        >Complete</Button>
                                    </div>
                            }
                        </DialogTitle>
                        <DialogContent>
                            {
                                !isReady && props.type === 'updated' ?
                                    <div className="flex items-center w-full justify-center py-8">
                                        <HashLoader color={Colors.MAIN} size={100} />
                                    </div>
                                    :
                                    <div className="flex flex-col gap-5 w-full">
                                        <TextField
                                            placeholder="Title"
                                            type={'text'}
                                            variant="outlined"
                                            size={'small'}
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            sx={{ width: '100%' }}
                                            slotProps={{
                                                input: {
                                                    sx: { color: '#000', borderRadius: 3 },
                                                },
                                                htmlInput: { maxLength: 25 }
                                            }}
                                        />
                                        <TextField
                                            placeholder="Description"
                                            type={'text'}
                                            variant="outlined"
                                            size={'small'}
                                            value={desc}
                                            onChange={(e) => setDesc(e.target.value)}
                                            sx={{ width: '100%' }}
                                            rows={5}
                                            multiline
                                            slotProps={{
                                                input: {
                                                    sx: { color: '#000', borderRadius: 3 },
                                                }
                                            }}
                                        />
                                        <div className="w-full">
                                            <p className="text-sm mb-1 font-semibold text-gray-500">Priority</p>
                                            <div className="flex flex-row w-full items-center justify-between gap-3">
                                                {
                                                    priorities.map((item) => (
                                                        <div
                                                            key={item.type}
                                                            onClick={() => setPriority(item.type)}
                                                            className="w-[50%] flex items-center justify-center py-2 cursor-pointer rounded-md"
                                                            style={{ backgroundColor: priority === item.type ? item.color : '#fff', border: `1px solid ${item.color}` }}
                                                        >
                                                            <p className="text-sm capitalize" style={{ color: priority === item.type ? '#fff' : item.color }}>{item.type}</p>
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                        <div className="w-full">
                                            <p className="text-sm mb-1 font-semibold text-gray-500">Due Date</p>
                                            <MobileDatePicker
                                                value={dueDate}
                                                onChange={(date) => setDueDate(date)}
                                                sx={{ borderRadius: 3 }}
                                                slotProps={{ textField: { size: 'small' } }}
                                                closeOnSelect={true}
                                            />
                                        </div>
                                        <div className="w-full">
                                            <p className="text-sm mb-1 font-semibold text-gray-500">Members</p>
                                            <Autocomplete
                                                options={memberData}
                                                getOptionLabel={(option) => `${option.first_name} ${option.last_name}`}
                                                onChange={handleAddMembers}
                                                blurOnSelect
                                                size={'small'}
                                                open={isMemberOpen}
                                                onOpen={GetMembers}
                                                onClose={() => setMemberOpen(false)}
                                                loading={isMemberLoading}
                                                renderInput={(params) => (
                                                    <TextField {...params} placeholder="Choose Member" />
                                                )}
                                                renderOption={(props, option) => (
                                                    <Box component="li" {...props}>
                                                        <img
                                                            src={option.avatar}
                                                            alt={option.first_name}
                                                            style={{
                                                                width: 30,
                                                                height: 30,
                                                                borderRadius: "50%",
                                                                marginRight: 10
                                                            }}
                                                        />
                                                        <Typography>
                                                            {option.first_name} {option.last_name}
                                                        </Typography>
                                                    </Box>
                                                )}
                                                value={null}
                                            />
                                            <Grid container spacing={1} sx={{ marginTop: 3 }}>
                                                {
                                                    members.map((item: IMember) => (
                                                        <Grid size={3} key={item.id}>
                                                            <div className="flex flex-col gap-2 items-center">
                                                                <img src={item.avatar} className="rounded-full w-[80%] h-auto aspect-square" alt="" />
                                                                <p className="text-sm text-black">{item.first_name}</p>
                                                                <div onClick={() => handleRemoveMember(item.id)} className="bg-gray-400 rounded-md px-2 cursor-pointer hover:bg-red-600">
                                                                    <small className="text-white text-xs">Remove</small>
                                                                </div>
                                                            </div>
                                                        </Grid>
                                                    ))
                                                }
                                            </Grid>
                                        </div>
                                    </div>
                            }
                        </DialogContent>
                        <DialogActions>
                            <Button
                                disabled={isLoading}
                                color={'primary'}
                                variant={'text'}
                                onClick={onClose}
                                sx={{ textTransform: 'capitalize', borderRadius: 3 }}
                            >Cancel</Button>
                            {
                                props.type === 'add' || props.data.isCompleted ? null :
                                    <Button
                                        disabled={isLoading}
                                        color={'error'}
                                        size={'medium'}
                                        sx={{ borderRadius: 2, color: '#fff', textTransform: 'capitalize' }}
                                        variant={'contained'}
                                        onClick={onDelete}
                                        startIcon={(<Icon fontSize={'small'} sx={{ color: '#fff' }}>delete</Icon>)}
                                    >Delete</Button>
                            }
                            {
                                props.data.isCompleted ? null :
                                    <Button
                                        disabled={isLoading}
                                        color={props.type === 'update' ? 'warning' : 'success'}
                                        size={'medium'}
                                        sx={{ borderRadius: 2, color: '#fff', textTransform: 'capitalize' }}
                                        variant={'contained'}
                                        onClick={() => onSave('save')}
                                        startIcon={(<Icon fontSize={'small'} sx={{ color: '#fff' }}>{props.type === 'update' ? 'edit' : 'check_circle_outline'}</Icon>)}
                                    >{props.type === 'update' ? 'Edit' : 'Save'}</Button>
                            }
                        </DialogActions>
                    </Dialog>
                    : null
            }
        </React.Fragment>
    )
}