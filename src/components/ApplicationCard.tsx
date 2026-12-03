import { type ApplicationCardProps } from '../interfaces/ApplicationInt'
import SingleApplicationCard from '../components/SingleApplicationCard'

interface ApplicationCardDataProps {
    data: ApplicationCardProps[]
    color: string
    isMovingOnParent: boolean
}

export default function ApplicationCard({ data, color, isMovingOnParent }: ApplicationCardDataProps) {

    return (
        <div className='flex flex-col gap-2'>
            {
                data.map((application, index) => (
                    <SingleApplicationCard key={index} application={application} color={color} isMovingOnParent={isMovingOnParent} />
                ))
            }
        </div>
    )
}