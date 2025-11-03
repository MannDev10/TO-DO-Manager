import { Icon, ListItemIcon, ListItemText, Menu, MenuItem, Toolbar } from "@mui/material";
import { SideBar } from "../../components/sidebar";
import { TodoList } from "../../components/todoList";
import { Header } from "../../components/header";
import React from "react";
import moment from "moment";
import { Colors } from "../../utils/styles";
import { Reorder } from "framer-motion";
import { TaskDetailDialog } from "../../components/taskDialog";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../stores/rootReducer";
import type { ITask } from "../../interfaces";
import { HashLoader } from "react-spinners";
import { fetchTaskData } from "../../stores/reducers/task";

const filters = [
    { color: Colors.PRIMARY, label: 'Ongoing', type: 'status', filter: 'ongoing' },
    { color: Colors.SUCCESS, label: 'Finish', type: 'status', filter: 'finish' },
    { color: Colors.WARNING, label: 'High', type: 'priority', filter: 'high' },
    { color: Colors.SECONDARY, label: 'Normal', type: 'priority', filter: 'normal' }
]

const TasksPage = () => {
    const dispatch = useDispatch()
    const TaskRedux = useSelector((state: RootState) => state.task_data.listTask)
    const [init, setInit] = React.useState(false)
    const [TaskList, setTaskList] = React.useState<any[]>([])
    const [TaskBackup, setTaskBackup] = React.useState<any[]>([])
    const [isLoading, setLoading] = React.useState(true)
    const [isDetail, setDetail] = React.useState(false)
    const [detailType, setDetailType] = React.useState('add')
    const [date, setDate] = React.useState<any>(moment())
    const [SelectedTask, setSelectedTask] = React.useState<any>({})
    const [isFilterTask, setFilterTask] = React.useState<null | HTMLElement>(null);
    const openFilter = Boolean(isFilterTask);

    const onFilterOpen = React.useCallback((event: any) => {
        setFilterTask(event.currentTarget);
    }, [isFilterTask]);

    const GetTasks = (data: any) => {
        setTaskList(data)
        setTaskBackup(data)
    }

    const onDetail = React.useCallback((type: string, data?: any) => {
        setDetailType(type)
        if (type !== 'add') {
            setSelectedTask(data)
        }
        setTimeout(() => {
            setDetail(true)
        }, 100)
    }, [SelectedTask, isDetail])

    const onDate = React.useCallback((date: any) => {
        setDate(date)
        const filtered = TaskBackup.filter((item: ITask) => moment(item.dueDate, 'DD-MMM-YYYY HH:mm').isSame(moment(date, 'DD-MMM-YYYY'), 'day'))
        setTaskList(filtered)
    }, [date, TaskList])

    const onSearch = React.useCallback((e: string) => {
        const filtered = TaskBackup.filter((item: ITask) => item.title.toLowerCase().includes(e.toLowerCase()))
        setTaskList(filtered)
    }, [TaskList])

    const onFilter = (e: any) => {
        const filtered = TaskBackup.filter((item: ITask) => {
            if (e.type === 'status') {
                if (e.filter === 'ongoing') {
                    return item.isCompleted === false
                } else {
                    return item.isCompleted === true
                }
            } else {
                return item.priority === e.filter
            }
        })
        setTaskList(filtered)
        setFilterTask(null)
    }

    const onReorder = React.useCallback((e: any) => {
        setTaskList(e)
        setTaskBackup(e)
        dispatch(fetchTaskData(e))
    }, [TaskList, TaskBackup, dispatch])

    React.useEffect(() => {
        async function Initial() {
            setLoading(true)
            GetTasks(TaskRedux)
            setTimeout(() => {
                setLoading(false)
            }, 1500)
        }
        Initial()
    }, [init])

    return (
        <main className="bg-[#f7f7ff] min-h-[100vh] w-full">
            <SideBar page={'todolist'} title={'TO-DO LIST'} />
            <div className="flex justify-end w-full">
                <div className="w-[calc(100%-240px)] max-sm:w-full">
                    <div className="w-full p-10 max-sm:p-5">
                        <Toolbar />
                        <Header
                            addTask={() => onDetail('add')}
                            filter={onFilterOpen}
                            date={date}
                            onDate={onDate}
                            onSearch={onSearch}
                        />
                        {
                            isLoading ?
                                <div className="flex flex-col w-full gap-5 h-[40vh] items-center justify-center">
                                    <HashLoader color={Colors.MAIN} size={100} />
                                </div>
                                :
                                <>
                                    {
                                        TaskList.length === 0 ?
                                            <div className="flex flex-col w-full gap-5 h-[40vh] items-center justify-center">
                                                <Icon sx={{ fontSize: '15vh', color: Colors.SECONDARY }}>checklist</Icon>
                                                <p style={{ color: Colors.SECONDARY }} className="text-2xl">No Data</p>
                                            </div>
                                            :
                                            <Reorder.Group
                                                axis="y"
                                                onReorder={onReorder}
                                                values={TaskList}
                                                layoutScroll
                                                className="flex flex-col w-full gap-3 mt-10"
                                            >
                                                {
                                                    TaskList.map((item) => (
                                                        <TodoList key={item.id} data={item} onDetail={onDetail} />
                                                    )).reverse()
                                                }
                                            </Reorder.Group>
                                    }
                                </>
                        }
                    </div>
                </div>
            </div>
            <Menu
                anchorEl={isFilterTask}
                open={openFilter}
                onClose={() => setFilterTask(null)}
                keepMounted
                disableScrollLock
            >
                {
                    filters.map((item, index) => (
                        <MenuItem key={index} onClick={() => onFilter(item)}>
                            <ListItemIcon>
                                <Icon sx={{ color: item.color, fontSize: 15 }}>circle</Icon>
                            </ListItemIcon>
                            <ListItemText>{item.label}</ListItemText>
                        </MenuItem>
                    ))
                }
            </Menu>
            <TaskDetailDialog
                type={detailType}
                isOpen={isDetail}
                onClose={() => {
                    setDetail(false)
                    setSelectedTask({})
                }}
                onFinish={GetTasks}
                data={SelectedTask}
            />
        </main>
    )
}

export default TasksPage;