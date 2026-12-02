import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { type FormFieldTemplate } from '../interfaces/FormInt'
import FormTemplate from '../components/FormTemplate'
import { login, register } from "../services/auth"
import { getErrorMessage } from "../services/api"

// Must match UserCreate in the back-end (app/schemas/user.py)
const PASSWORD_MIN_LENGTH = 8

export default function RegistrationPage() {

    // Input States
    const [name, setName] = useState<string>("")
    const [surname, setSurname] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [confirmPassword, setConfirmPassword] = useState<string>("")
    // The CV is not sent to the API yet (no upload route in the back-end)
    const [, setCvFile] = useState<File | null>(null)

    const fields: FormFieldTemplate[] = [
        {
            label: "Prénom",
            id: "name",
            placeholder: "Votre prénom...",
            inputType: "text",
            value: name,
            setter: setName,
            isRequire: true
        },
        {
            label: "Nom",
            id: "surname",
            placeholder: "Votre nom...",
            inputType: "text",
            value: surname,
            setter: setSurname,
            isRequire: true
        },
        {
            label: "Courriel",
            id: "email",
            placeholder: "exemple@exemple.com",
            inputType: "email",
            value: email,
            setter: setEmail,
            isRequire: true
        },
        {
            label: "Mot de passe",
            id: "password",
            placeholder: "**********",
            inputType: "password",
            value: password,
            setter: setPassword,
            isRequire: true
        },
        {
            label: "Confirmez le mot de passe",
            id: "confirmPassword",
            placeholder: "*******",
            inputType: "password",
            value: confirmPassword,
            setter: setConfirmPassword,
            isRequire: true
        },
        {
            label: "Votre CV",
            id: "cv",
            inputType: "file",
            setter: setCvFile,
            isRequire: false
        }
    ]

    // Errors / Loading
    const [errorRegistration, setErrorRegistration] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // Navigate
    const navigate = useNavigate()

    const validate = (): string => {
        if (!name.trim() || !surname.trim()) return "Le prénom et le nom sont obligatoires"
        if (password.length < PASSWORD_MIN_LENGTH) return `Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères`
        if (password !== confirmPassword) return "Les mots de passe ne correspondent pas"
        return ""
    }

    const handleRegistration = async () => {
        const validationError = validate()
        setErrorRegistration(validationError)
        if (validationError) return

        setIsLoading(true)
        try {
            await register({
                first_name: name.trim(),
                last_name: surname.trim(),
                email: email.trim(),
                password,
            })
        } catch (err) {
            setErrorRegistration(getErrorMessage(err, { 409: "Un compte existe déjà avec ce courriel" }))
            setIsLoading(false)
            return
        }

        // Account created: log in automatically, otherwise redirect to the login page
        try {
            await login({ email: email.trim(), password })
            navigate("/")
        } catch {
            navigate("/login", { state: { email: email.trim() } })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex flex-row max-w-screen w-full">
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
                            Un longueur d'avance.
                        </div>
                    </div>
                    <div className="text-gray-400 mt-4">
                        Centralise les offres et suis chacune de tes candidatures.
                    </div>

                    <ul className="text-white flex flex-col gap-4 my-7">
                        <li className="flex flex-row">
                            <span className="text-[#ffcb57] cursor-pointer bg-[#8d7541] w-6 h-6 p-1 flex justify-center items-center rounded-full font-bold mx-2">✓</span>
                            Hello Work, Mon Alternance et France Travail réunis ensemble
                        </li>
                        <li className="flex flex-row">
                            <span className="text-[#ffcb57] cursor-pointer bg-[#8d7541] w-6 h-6 p-1 flex justify-center items-center rounded-full font-bold mx-2">✓</span>
                            Tableau Kanban de suivi de vos candidatures
                        </li>
                        <li className="flex flex-row">
                            <span className="text-[#ffcb57] cursor-pointer bg-[#8d7541] w-6 h-6 p-1 flex justify-center items-center rounded-full font-bold mx-2">✓</span>
                            IA et courriels pour vous accompagner.
                        </li>
                    </ul>
                </div>

                <div>

                </div>
            </div>
            <FormTemplate title="inscription" fields={fields} error={errorRegistration} isLoading={isLoading} onSubmit={handleRegistration} />
        </div>
    )
}
