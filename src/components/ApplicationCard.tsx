import { type ApplicationCardProps } from '../interfaces/ApplicationInt'
import SingleApplicationCard from '../components/SingleApplicationCard'
import { type columnProps } from '../pages/ApplicationsPage'

interface ApplicationCardDataProps {
    colums: columnProps []
    data: ApplicationCardProps[]
    color: string
    isMovingOnParent: boolean
}

export default function ApplicationCard({ colums, data, color, isMovingOnParent }: ApplicationCardDataProps) {

    return (
        <div className='flex flex-col gap-2'>
            {
                data.map((application, index) => (
                    <SingleApplicationCard key={index} colums={colums} application={application} color={color} isMovingOnParent={isMovingOnParent} />
                ))
            }
        </div>
    )
}