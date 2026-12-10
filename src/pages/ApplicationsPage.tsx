import ApplicationCard from '../components/ApplicationCard'
import { UseCandidate } from '../hooks/Candidate'
import ApplicationModal from '../components/ApplicationModal'
import { useState } from 'react'

export interface columnProps {
    label: string
    color: string
}

export default function ApplicationsPage() {

    // Exemple data
    const { applications } = UseCandidate()

    const columns: columnProps[] = [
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

    // Add new card

    const [isVisible, setIsVisible] = useState<boolean>(false)

    const clickTest = () => {
        setIsVisible(true)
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
        <div className="h-full">
            <div className={`flex h-full flex-row items-start justify-start gap-4 overflow-x-auto pb-4 select-none transition ${isVisible ? "blur-sm" : ""} bg-[url('/fond.jpeg')] bg-cover bg-center bg-no-repeat p-8 pt-15`}
                id='containerColumnsApplicationPage'
                onPointerDown={(e) => { setIsClicking(true); e.currentTarget.style.cursor = "grabbing"; setLastX(e.clientX) }}
                onPointerUp={(e) => { setIsClicking(false); e.currentTarget.style.cursor = "default" }}
                onPointerLeave={(e) => { setIsClicking(false); e.currentTarget.style.cursor = "default" }}
                onPointerMove={scrollMouse}>
                {
                    columns.map(column =>
                        <div data-column={column.label} key={column.label} className={`flex w-72 shrink-0 flex-col rounded-lg border border-gray-300 bg-[#F9F8F8] px-3 py-2 shadow-xl`}>
                            <div className="flex flex-row gap-2 items-center justify-center border-b py-2 border-b-black mb-4">
                                {/*
                                <span className={`inline-block w-3.5 h-3.5 rounded-full`} style={{ backgroundColor: column.color }}></span>
                                */}
                                <h3 className='font-bold'>{column.label}</h3>
                            </div>

                            <ApplicationCard colums={columns} data={applications.filter(card => card.state === column.label)} color={column.color} isMovingOnParent={isClicking}></ApplicationCard>

                            <button onClick={() => clickTest()} className='flex mt-3 mb-2 py-1 shadow-lg px-3 justify-self-center self-center hover:cursor-pointer rounded-lg bg-[#ffd67d] hover:bg-[#ffcb57]'>
                                + Ajouter
                            </button>
                        </div>
                    )
                }
            </div>

            <ApplicationModal isVisible={isVisible} setterIsvisible={setIsVisible} />
        </div>
    )
}