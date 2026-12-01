import { useNavigate } from "react-router-dom"

const features = [
    "Hello Work, Mon Alternance et France Travail réunis ensemble",
    "Tableau Kanban de suivi de vos candidatures",
    "IA et courriels pour vous accompagner.",
]

// Panneau de présentation affiché à gauche des pages de connexion / inscription
export default function AuthSidePanel() {
    const navigate = useNavigate()

    return (
        <div className="bg-[#12131C] px-15 py-8 lg:w-[50vw] md:hidden lg:flex flex flex-col justify-between">
            <button className="flex flex-row items-center justify-start gap-1 hover:cursor-pointer" onClick={() => navigate("/")}>
                <div className="mb-10 flex justify-center items-center gap-2">
                    <img className="w-12 h-12 bg-white rounded-full shrink-0 object-contain" src="/Logo.png" alt="NextStep" />
                </div>
                <div className="flex mb-10 flex-row gap-0 text-[#ffcb57] justify-center items-center font-bold text-2xl">
                    NextStep
                </div>
            </button>

            <div>
                <div className="text-white text-5xl font-bold flex flex-col gap-1">
                    Toutes tes
                    <br />
                    candidatures.
                    <br />
                    <div className="text-[#ffcb57] text-4xl">
                        Une longueur d'avance.
                    </div>
                </div>
                <div className="text-gray-400 mt-4">
                    Centralise les offres et suis chacune de tes candidatures.
                </div>

                <ul className="text-white flex flex-col gap-4 my-7">
                    {features.map(feature => (
                        <li key={feature} className="flex flex-row">
                            <span className="text-[#ffcb57] bg-[#8d7541] w-6 h-6 p-1 flex justify-center items-center rounded-full font-bold mx-2">✓</span>
                            {feature}
                        </li>
                    ))}
                </ul>
            </div>

            <div></div>
        </div>
    )
}
