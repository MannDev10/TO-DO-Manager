import { Autocomplete, Box, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, Icon, IconButton, MenuItem, Select, Slide, Stack, TextField, Typography } from "@mui/material";
import type { TransitionProps } from "@mui/material/transitions";
import React from "react";
import { isMobile } from "react-device-detect";
import { toast } from "react-toastify";
import type { IMember, INote, ITask } from "../interfaces";
import { Colors } from "../utils/styles";
import { HashLoader } from 'react-spinners'
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../stores/rootReducer";
import moment from "moment";
import { fetchNoteData } from "../stores/reducers/note";

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any, any>;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const colors = ['#E1B761', '#E67E22', '#E74C3C', '#9B59B6', '#3498DB', '#2ECC71', '#FF6B6B', '#F4B400', '#2A9D8F', '#718355', '#9A8C98', '#3D348B']

export const NoteDetailDialog = (props: { isOpen: boolean; onClose: any; data: INote; onFinish: any, type: string }) => {
    const dispatch = useDispatch()
    const NoteRedux = useSelector((state: RootState) => state.note_data.listNote)
    const [isReady, setReady] = React.useState(false);
    const [title, setTitle] = React.useState('')
    const [desc, setDesc] = React.useState('')
    const [color, setColor] = React.useState('#E1B761')

    const onClose = () => {
        props.onClose()
        setTitle('')
        setDesc('')
    }

    const onSave = async () => {
        try {
            const data = {
                id: moment().format('x'),
                title: title,
                description: desc,
                color: color,
                createdAt: moment().format('DD-MMM-YYYY HH:mm')
            }
            if (props.type === 'add') {
                dispatch(fetchNoteData([...NoteRedux, data]))
                onClose()
                toast.success('Task added successfully!')
                props.onFinish([...NoteRedux, data])
            } else {
                const updated = NoteRedux.map((item) =>
                    item.id === props.data.id ? { ...item, ...data } : item
                );
                dispatch(fetchNoteData(updated))
                onClose()
                toast.success('Task updated successfully!')
                props.onFinish(updated)
            }
        } catch (error) {
            console.log(error)
            toast.error('an error occurred!')
        }
    }

    const Initial = () => {
        const data = props.data as INote
        setTitle(data.title)
        setDesc(data.description)
        setColor(data.color)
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
                        <DialogTitle>Add Note</DialogTitle>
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
                                            <p className="text-sm mb-1 font-semibold text-gray-500">Pick a color</p>
                                            <Grid container spacing={1} sx={{ marginTop: 1 }}>
                                                {
                                                    colors.map((item) => (
                                                        <Grid size={2} key={item}>
                                                            <div
                                                                onClick={() => setColor(item)}
                                                                style={{ backgroundColor: item, cursor: 'pointer', border: `3px solid ${item === color ? '#ababab' : '#fff'}` }}
                                                                className="flex flex-col gap-2 items-center w-full h-auto aspect-square rounded-md"
                                                            ></div>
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
                                color={'primary'}
                                variant={'text'}
                                onClick={onClose}
                                sx={{ textTransform: 'capitalize', borderRadius: 3 }}
                            >Cancel</Button>
                            <Button
                                color={'success'}
                                size={'medium'}
                                sx={{ borderRadius: 2, color: '#fff', textTransform: 'capitalize' }}
                                variant={'contained'}
                                onClick={onSave}
                                startIcon={(<Icon fontSize={'small'} sx={{ color: '#fff' }}>check_circle_outline</Icon>)}
                            >Save</Button>
                        </DialogActions>
                    </Dialog>
                    : null
            }
        </React.Fragment>
    )
}