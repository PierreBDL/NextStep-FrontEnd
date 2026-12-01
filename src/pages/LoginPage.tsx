import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { type FormFieldTemplate } from '../interfaces/FormInt'
import FormTemplate from '../components/FormTemplate'
import AuthSidePanel from "../components/AuthSidePanel"
import { login } from "../services/auth"
import { ApiError } from "../services/api"

export default function LoginPage() {

    // Courriel pré-rempli si on arrive depuis l'inscription
    const location = useLocation()
    const registeredEmail = (location.state as { email?: string } | null)?.email ?? ""

    // Input States
    const [email, setEmail] = useState<string>(registeredEmail)
    const [password, setPassword] = useState<string>("")

    const fields: FormFieldTemplate[] = [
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
        }
    ]

    // Errors / Loading
    const [errorLogin, setErrorLogin] = useState<string>("")
    const [isLoading, setIsLoading] = useState<boolean>(false)

    // Navigate
    const navigate = useNavigate()

    const handleLogin = async () => {
        setErrorLogin("")
        setIsLoading(true)
        try {
            await login({ email: email.trim(), password })
            navigate("/")
        } catch (err) {
            setErrorLogin(err instanceof ApiError ? err.message : "Une erreur est survenue")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex flex-row max-w-screen w-full">
            <AuthSidePanel />
            <FormTemplate title="connexion" fields={fields} error={errorLogin} isLoading={isLoading} onSubmit={handleLogin} />
        </div>
    )
}
