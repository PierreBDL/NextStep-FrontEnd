import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { type FormFieldTemplate } from '../interfaces/FormInt'
import FormTemplate from '../components/FormTemplate'
import AuthSidePanel from "../components/AuthSidePanel"
import { login, register } from "../services/auth"
import { ApiError } from "../services/api"

// Doit rester aligné avec UserCreate côté back-end (app/schemas/user.py)
const PASSWORD_MIN_LENGTH = 8

export default function RegistrationPage() {

    // Input States
    const [name, setName] = useState<string>("")
    const [surname, setSurname] = useState<string>("")
    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [confirmPassword, setConfirmPassword] = useState<string>("")
    // Le CV n'est pas encore envoyé à l'API (pas de route d'upload côté back-end)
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
            setErrorRegistration(err instanceof ApiError ? err.message : "Une erreur est survenue")
            setIsLoading(false)
            return
        }

        // Compte créé : connexion automatique, sinon redirection vers la page de connexion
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
            <AuthSidePanel />
            <FormTemplate title="inscription" fields={fields} error={errorRegistration} isLoading={isLoading} onSubmit={handleRegistration} />
        </div>
    )
}
