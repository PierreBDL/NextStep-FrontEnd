import { useState } from "react"
import { type states } from '../interfaces/ApplicationInt'
import { UseCandidate } from "../hooks/Candidate"

interface ApplicationModalProps {
    isVisible: boolean
    setterIsvisible: (value: boolean) => void
}

export default function ApplicationModal({ isVisible = false, setterIsvisible }: ApplicationModalProps) {

    // Fields
    const [title, setTitle] = useState<string>("")
    const [company, setCompany] = useState<string>("")
    const [source, setSource] = useState<string>("")
    const [state, setState] = useState<states>("A Postuler")

    // States
    const statesTab: states[] = [
        "A Postuler",
        "Envoyées",
        "Relance",
        "Entretiens",
        "Acceptées",
        "Refusées"
    ]

    // Hook candidate
    const { addApplication } = UseCandidate()

    // Submit
    const handleSubmit = () => {
        addApplication(title, company, source, state)

        setterIsvisible(false)
        setTitle("")
        setCompany("")
        setSource("")
        setState("A Postuler")
    }

    return (
        <div className={`${isVisible ? "flex" : "hidden"} fixed inset-0 z-999 justify-center items-center`}>
            <div className="border-gray-600 p-9 px-15 rounded-2xl border bg-gray-50 flex flex-col justify-around items-center text-black">
                <h1 className="text-xl mb-4">Ajouter une candidature</h1>
                <form action="" className="flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                        <label>Titre</label>
                        <input type="text" className="border border-gray-400 p-1 rounded-lg" value={title} placeholder="Développeur web" onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className="flex flex-row justify-between gap-6">
                        <div className="flex flex-col gap-2 w-50">
                            <label>Entreprise</label>
                            <input type="text" className="border border-gray-400 p-1 rounded-lg" value={company} placeholder="NextStep" onChange={(e) => setCompany(e.target.value)} />
                        </div>
                        <div className="flex flex-col gap-2 w-50">
                            <label>Source</label>
                            <input type="text" className="border border-gray-400 p-1 rounded-lg" value={source} placeholder="France Travail" onChange={(e) => setSource(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <label>Etape</label>
                        <select className="border border-gray-400 p-1 rounded-lg">
                            {
                                statesTab.map(stateMapChoose => (
                                    <option value={stateMapChoose} onChange={() => setState(stateMapChoose)}>{stateMapChoose}</option>
                                ))
                            }
                        </select>
                    </div>

                    <div className="mt-2 flex items-center justify-end gap-2.5 border-t border-[#E6E4DC] pt-4">
                        <button type="button" onClick={() => setterIsvisible(false)} className="rounded-lg border border-[#E6E4DC] bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-[#F5F4EF]">
                            Annuler
                        </button>
                        <button type="submit" onClick={(e) => { e.preventDefault(); handleSubmit() }} className="rounded-lg bg-[#ffcb57] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#d5a94a]">
                            Ajouter
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
