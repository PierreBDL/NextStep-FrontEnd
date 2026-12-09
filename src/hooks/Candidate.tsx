import { createContext, useContext, useState, type ReactNode } from 'react'
import { type ApplicationCardProps, type states } from '../interfaces/ApplicationInt'
import { ApplicationData } from '../example/ApplicationData'

interface CandidateHookValue {
    applications: ApplicationCardProps[]
    addApplication: (title: string, company: string, source: string, state?: states) => void
    moveApplication: (target: ApplicationCardProps, newState: states) => void
}

const candidateContext = createContext<CandidateHookValue | undefined>(undefined)

/* ---------------------
        Provider
----------------------*/

export function CandidateProvider({ children }: { children: ReactNode }) {
    const [applications, setApplications] = useState<ApplicationCardProps[]>(ApplicationData)

    const moveApplication = (target: ApplicationCardProps, newState: states) => {
        setApplications(prev =>
            prev.map(item =>
                item.id === target.id ? { ...item, state: newState } : item
            )
        )
    }

    const addApplication = (job: string, company: string, source: string, state: states = "A Postuler") => {
            setApplications(prev => [
                ...prev,
                {
                    id: Math.max(0, ...prev.map(item => item.id)) + 1,
                    job,
                    company,
                    source,
                    date: new Date(),
                    state
                }
            ])
        }


    return (
        <candidateContext.Provider value={{ applications, addApplication, moveApplication }}>
            {children}
        </candidateContext.Provider>
    )
}

/* ---------------------
        UseCandidate
----------------------*/


export function UseCandidate() {
    const ctx = useContext(candidateContext);
    if (!ctx) {
        throw new Error("Pas de provider pour les candidatures")
    }
    return ctx
}
