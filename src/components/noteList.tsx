import { Grid, Icon, IconButton } from "@mui/material"
import type { INote } from "../interfaces"
import moment from "moment"
import { isMobile } from "react-device-detect"

export const NoteList = (props: { data: INote, onDetail: any, onDelete: any }) => {
    return (
        <Grid size={isMobile ? 6 : 3}>
            <div className="w-full rounded-xl" style={{ boxShadow: '4px 5px 5px -1px rgba(0,0,0,0.32)', backgroundColor: props.data.color }}>
                <div className="flex flex-col p-5 w-full gap-3">
                    <p className="text-xl text-white w-full whitespace-nowrap overflow-hidden overflow-ellipsis">{props.data.title}</p>
                    <div className="bg-white opacity-[0.5] h-[0.5px]"></div>
                    <div
                        className="h-[200px] max-sm:h-[150px] overflow-y-scroll text-white text-sm leading-relaxed pr-3 [scrollbar-width:none] [-ms-overflow-style:none] hide-scrollbar"
                        style={{ WebkitOverflowScrolling: "touch", }}
                    >{props.data.description}</div>
                    <div className="bg-white opacity-[0.5] h-[0.5px]"></div>
                    <div className="flex flex-row items-center justify-between">
                        <p className="text-sm text-white">{moment(props.data.cratedAt).format('DD/MM/YY')}</p>
                        <div className="flex flex-row items-center gap-1">
                            <IconButton color='warning' sx={{ border: '1px solid #fff' }} onClick={() => props.onDetail('update', props.data)}>
                                <Icon sx={{ fontSize: 15, color: '#fff' }}>edit</Icon>
                            </IconButton>
                            <IconButton color='error' sx={{ border: '1px solid #fff' }} onClick={() => props.onDelete(props.data)}>
                                <Icon sx={{ fontSize: 15, color: '#fff' }}>close</Icon>
                            </IconButton>
                        </div>
                    </div>
                </div>
            </div>
        </Grid>
    )
}