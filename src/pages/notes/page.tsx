import { Grid, Icon, Toolbar } from "@mui/material";
import { SideBar } from "../../components/sidebar";
import { NoteDetailDialog } from "../../components/noteDialog";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../stores/rootReducer";
import type { INote } from "../../interfaces";
import { NoteList } from "../../components/noteList";
import { toast } from "react-toastify";
import { fetchNoteData } from "../../stores/reducers/note";
import { isMobile } from "react-device-detect";

const NotesPage = () => {
    const dispatch = useDispatch()
    const NoteRedux = useSelector((state: RootState) => state.note_data.listNote)
    const [init, setInit] = React.useState(false)
    const [NoteData, setNoteData] = React.useState<any[]>([])
    const [isDetail, setDetail] = React.useState(false)
    const [detailType, setDetailType] = React.useState('add')
    const [SelectedNote, setSelectedNote] = React.useState<any>({})

    const GetNotes = (data: any) => {
        setNoteData(data)
    }

    const onDelete = (data: INote) => {
        const deleted = NoteRedux.filter((item) => item.id !== data.id)
        dispatch(fetchNoteData(deleted))
        toast.success('Task deleted successfully!')
        setNoteData(deleted)
    }

    const onDetail = React.useCallback((type: string, data?: any) => {
        setDetailType(type)
        if (type === 'update') {
            setSelectedNote(data)
        }
        setTimeout(() => {
            setDetail(true)
        }, 100)
    }, [SelectedNote, isDetail])

    React.useEffect(() => {
        async function Initial() {
            GetNotes(NoteRedux)
        }
        Initial()
    }, [init])
    return (
        <main className="bg-[#f7f7ff] min-h-[100vh] w-full">
            <SideBar page={'stickynote'} title={'STICKY NOTES'} />
            <div className="flex justify-end w-full">
                <div className="w-[calc(100%-240px)] max-sm:w-full">
                    <div className="w-full p-10 max-sm:p-3">
                        <Toolbar />
                        <Grid container spacing={1}>
                            {
                                NoteData.map((item: INote) => (
                                    <NoteList key={item.id} data={item} onDetail={onDetail} onDelete={onDelete} />
                                ))
                            }
                            <Grid size={isMobile ? 6 : 3}>
                                <div onClick={() => onDetail('add')} className="bg-gray-300 hover:bg-gray-500 cursor-pointer flex items-center justify-center rounded-xl h-full w-full min-h-[300px]">
                                    <Icon fontSize="large" sx={{ color: '#fff' }}>add</Icon>
                                </div>
                            </Grid>
                        </Grid>
                    </div>
                </div>
            </div>
            <NoteDetailDialog
                type={detailType}
                isOpen={isDetail}
                onClose={() => {
                    setDetail(false)
                    setSelectedNote({})
                }}
                onFinish={GetNotes}
                data={SelectedNote}
            />
        </main>
    )
}

export default NotesPage;