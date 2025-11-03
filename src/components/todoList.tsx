import { Avatar, AvatarGroup, Icon, IconButton } from "@mui/material"
import moment from "moment"
import { isMobile } from "react-device-detect"
import { Colors } from "../utils/styles"
import type { ITask } from "../interfaces"
import { Reorder, useMotionValue } from "framer-motion"
import React from "react"

export const TodoList = (props: { data: ITask, onDetail: any }) => {
    const y = useMotionValue(0);
    const [isDragging, setDragging] = React.useState(false);

    return (
        <Reorder.Item
            value={props.data}
            id={props.data.id}
            style={{ y }}
            dragListener={true}
            onDragStart={() => setDragging(true)}
            onDragEnd={() => {
                setTimeout(() => setDragging(false), 100);
            }}
            onClick={() => {
                if (!isDragging) {
                    props.onDetail('update', props.data)
                }
            }}
        >
            <div
                style={{ borderLeft: `5px ${props.data.isCompleted ? Colors.SUCCESS : Colors.PRIMARY} solid` }}
                className="w-full bg-white rounded-xl shadow-lg transition-transform duration-300 hover:scale-102 cursor-pointer"
            >
                <div className="flex flex-row items-center justify-between w-full p-3 max-sm:p-[10px 5px 10px 20px]">
                    <div className="flex flex-row items-center gap-3 w-[30%] max-sm:w-[70%]">
                        {
                            isMobile ? null :
                                <p className="text-gray-500 text-base">{moment(props.data.dueDate).format('D MMM')}</p>
                        }
                        {
                            props.data.isCompleted ?
                                <IconButton color='info' sx={{ backgroundColor: Colors.INFO + '30' }}>
                                    <Icon fontSize={isMobile ? 'medium' : 'large'} sx={{ color: Colors.SUCCESS }}>check</Icon>
                                </IconButton>
                                :
                                <>
                                    {
                                        props.data.priority === 'normal' ?
                                            <IconButton color='info' sx={{ backgroundColor: Colors.INFO + '30' }}>
                                                <Icon fontSize={isMobile ? 'medium' : 'large'} sx={{ color: Colors.INFO }}>schedule</Icon>
                                            </IconButton>
                                            :
                                            props.data.priority === 'high' ?
                                                <IconButton color='warning' sx={{ backgroundColor: Colors.WARNING + '30' }}>
                                                    <Icon fontSize={isMobile ? 'medium' : 'large'} sx={{ color: Colors.WARNING }}>warning</Icon>
                                                </IconButton>
                                                :
                                                <IconButton color='warning' sx={{ backgroundColor: Colors.SECONDARY + '30' }}>
                                                    <Icon fontSize={isMobile ? 'small' : 'large'} sx={{ color: Colors.SECONDARY }}>question_mark</Icon>
                                                </IconButton>
                                    }
                                </>
                        }
                        {
                            isMobile ?
                                <div>
                                    <p className="text-base" style={{ color: Colors.SUBMAIN, textDecoration: props.data.isCompleted ? 'line-through' : 'none' }}>{props.data.title}</p>
                                    <p className="text-sm" style={{ color: Colors.SUBMAIN }}>
                                        <span className="text-gray-500">{moment(props.data.dueDate).format('YYYY-MM-DD')}</span>
                                    </p>
                                </div>
                                :
                                <p
                                    className="text-base"
                                    style={{
                                        color: Colors.SUBMAIN,
                                        textDecoration: props.data.isCompleted ? 'line-through' : 'none'
                                    }}>{props.data.title}</p>
                        }
                    </div>

                    <div className="flex flex-row items-center gap-3 w-[40%]">
                        <AvatarGroup max={3} spacing={"small"}>
                            {
                                props.data.workers.map((item) => (
                                    <Avatar alt={item.name} src={item.avatar} sx={{ backgroundColor: 'lightgray' }} />
                                ))
                            }
                        </AvatarGroup>
                        {
                            isMobile ? null :
                                <p className="text-base w-[90%] whitespace-nowrap overflow-hidden overflow-ellipsis" style={{ color: Colors.SUBMAIN }} >{props.data.description}</p>
                        }
                    </div>

                    <Icon fontSize={isMobile ? 'small' : 'medium'} sx={{ color: Colors.SECONDARY }}>drag_indicator</Icon>
                </div>
            </div>
        </Reorder.Item>
    )
}