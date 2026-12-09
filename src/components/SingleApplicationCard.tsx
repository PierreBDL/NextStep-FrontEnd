import { useState } from 'react'
import { type ApplicationCardProps } from '../interfaces/ApplicationInt'
import { type columnProps } from '../pages/ApplicationsPage'
import { type states } from '../interfaces/ApplicationInt'
import { UseCandidate } from '../hooks/Candidate'

interface SingleApplicationCardProps {
    colums: columnProps[]
    application: ApplicationCardProps
    color: string
    isMovingOnParent: boolean
}

export default function SingleApplicationCard({ colums, application, color, isMovingOnParent }: SingleApplicationCardProps) {

    // Use Candidate
    const { moveApplication } = UseCandidate()

    /* Drag and move */
    const [isClicking, setIsClicking] = useState<boolean>(false)
    const [lastX, setLastX] = useState<number>(0)
    const [lastY, setLastY] = useState<number>(0)
    const [x, setX] = useState(0)
    const [y, setY] = useState(0)

    const handleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
        if (!isClicking || isMovingOnParent) {
            return
        }

        setX(prev => prev + (e.clientX - lastX))
        setY(prev => prev + (e.clientY - lastY))
        setLastX(e.clientX)
        setLastY(e.clientY)
    }

    const stopHandleMove = (e: React.MouseEvent<HTMLSpanElement>) => {
        setIsClicking(false)
        e.currentTarget.style.cursor = "default"

        // Check if we are on a column
        const elOnCursor = document.elementsFromPoint(e.clientX, e.clientY).find(el => el.hasAttribute("data-column"))?.getAttribute("data-column")

        // Check if data is enable
        const matchedColumn = colums.find(col => col.label === elOnCursor)

        if (matchedColumn) {
            moveApplication(application, matchedColumn.label as states)
        }

        setX(0)
        setY(0)
    }

    return (
        <span style={{ borderColor: "000000", transform: `translate(${x}px, ${y}px)`}} className={`border rounded-lg hover:cursor-pointer hover:ring-1 p-2 w-64 flex flex-col gap-1.5 ${isClicking ? "bg-white z-400" : null}`}
            onPointerDown={(e) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); setIsClicking(true); e.currentTarget.style.cursor = "grabbing"; setLastX(e.clientX); setLastY(e.clientY) }}
            onPointerUp={(e) => stopHandleMove(e)}
            
            onPointerMove={handleMove}>
            <p className='text-sm text-gray-500'>{application.company}</p>
            <h2 className='text-lg'>{application.job}</h2>
            <div className='flex flex-row justify-between px-2 items-center'>
                <p className='text-xs bg-[#fbe8bf] max-w-[45%] p-1 rounded-lg px-2 text-center'>{application.source}</p>
                <p className='text-xs max-w-[45%] p-1 rounded-lg px-2 text-center'>{application.date.toLocaleDateString("fr-FR")}</p>
            </div>
        </span>
    )
}