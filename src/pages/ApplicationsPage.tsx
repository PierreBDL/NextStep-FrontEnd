import {ApplicationData} from '../example/ApplicationData'
import ApplicationCard from '../components/ApplicationCard'
import { useState } from 'react'

export interface columnProps {
    label: string
    color: string
}

export default function ApplicationsPage () {
    let columns: columnProps[] = [
        {
            label: "A Postuler",
            color: "#94A3B8"
        },
        {
            label: "Envoyées",
            color: "#4F46E5"
        },
        {
            label: "Relance",
            color: "#F59E0B"
        },
        {
            label: "Entretiens",
            color: "#0EA5E9"
        },
        {
            label: "Acceptées",
            color: "#16A34A"
        },
        {
            label: "Refusées",
            color: "#E11D48"
        }
    ]

    const clickTest = (column: string) => {
        alert("Ajouter à " + column)
    }

    /* Drag and scroll */
    const [isClicking, setIsClicking] = useState<boolean>(false)
    const [lastX, setLastX] = useState<number>(0)

    const scrollMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!isClicking) {
            return
        }

        e.currentTarget.scrollLeft -= e.clientX - lastX
        setLastX(e.clientX)
    }

    return (
        <div className="flex flex-row justify-around gap-4 min-h-dvh overflow-x-auto select-none"
            onMouseDown={(e) => {setIsClicking(true); e.currentTarget.style.cursor = "pointer"; setLastX(e.clientX)}}
            onMouseUp={(e) => {setIsClicking(false) ; e.currentTarget.style.cursor = "default"}}
            onMouseLeave={(e) => {setIsClicking(false) ; e.currentTarget.style.cursor = "default"}}
            onMouseMove={scrollMouse}>
            {
                columns.map(column => 
                    <div key={column.label} className="bg-[#F5F4EF] shadow-xl border border-gray-300 h-full p-2 py-2 px-3 rounded-lg">
                        <div className="flex flex-row gap-2 items-center justify-center border-b py-2 border-b-black mb-4">
                            <span className={`inline-block w-3.5 h-3.5 rounded-full`} style={{backgroundColor: column.color}}></span>
                            <h3>{column.label}</h3>
                        </div>

                        <ApplicationCard data-column={column.label} colums={columns} data={ApplicationData.filter(card => card.state === column.label)} color={column.color} isMovingOnParent={isClicking}></ApplicationCard>
                    
                        <button onClick={() => clickTest(column.label)} className='flex py-3 justify-self-center self-center hover:cursor-pointer'>
                            + Ajouter
                        </button>
                    </div>
                )
            }
        </div>
    )
}