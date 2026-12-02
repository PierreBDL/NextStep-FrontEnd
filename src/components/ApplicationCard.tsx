import { type ApplicationCardProps } from '../interfaces/ApplicationInt'

interface ApplicationCardDataProps {
    data: ApplicationCardProps[]
    color: string
}

export default function ApplicationCard ({data, color}: ApplicationCardDataProps) {
    return (
        <div className='flex flex-col gap-2'>
            {
                data.map(application => (
                    <div className='border rounded-lg hover:cursor-pointer hover:ring-1 p-2 bg-white w-64 flex flex-col gap-1.5' style={{borderColor: color}}>
                        <p className='text-sm text-gray-500'>{application.company}</p>
                        <h2 className='font-semibold text-lg'>{application.job}</h2>
                        <div className='flex flex-row justify-between px-2 items-center'>
                            <p className='text-xs bg-[#fbe8bf] max-w-[45%] p-1 rounded-lg px-2 text-center'>{application.source}</p>
                            <p className='text-xs'>Ajouté le {application.date.toLocaleDateString("fr-FR")}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}