import { type ApplicationCardProps } from '../interfaces/ApplicationInt'

interface ApplicationCardDataProps {
    data: ApplicationCardProps[]
}

export default function ApplicationCard ({data}: ApplicationCardDataProps) {
    return (
        <div>
            {
                data.map(application => (
                    <div>
                        <p>{application.company}</p>
                        <h2>{application.job}</h2>
                        <div>
                            <p>{application.source}</p>
                            <p>{application.date.toLocaleDateString("fr-FR")}</p>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}