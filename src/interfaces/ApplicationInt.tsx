export type states = "A Postuler" | "Envoyées" | "Relance" | "Entretiens"  | "Acceptées" | "Refusées"

export interface ApplicationCardProps {
    company: string
    job: string
    source: string
    date: Date
    state: states
}