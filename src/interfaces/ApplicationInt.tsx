export interface ApplicationCardProps {
    company: string
    job: string
    source: string
    date: Date
    state: "A Postuler" | "Envoyées" | "Relance" | "Entretiens"  | "Acceptées" | "Refusées"
}