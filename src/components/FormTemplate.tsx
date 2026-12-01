import { type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { type FormFieldTemplate } from '../interfaces/FormInt'
import errorImg from '../assets/erreur.png'

interface FormTemplateProps {
    title: 'inscription' | 'connexion'
    fields: FormFieldTemplate[]
    error: string
    isLoading: boolean
    onSubmit: () => void
}

export default function FormTemplate({ title, fields, error, isLoading, onSubmit }: FormTemplateProps) {

    // Navigate
    const navigate = useNavigate()

    const isRegistration = title === 'inscription'

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        onSubmit()
    }

    return (
        <div className='min-h-screen px-4 py-10 bg-[#F5F4EF] flex w-full items-center justify-center'>
            <div className='w-full max-w-md p-6 sm:p-8 bg-white rounded-2xl border border-gray-200'>
                <h1 className='text-2xl sm:text-3xl font-bold text-center'>{title[0].toUpperCase() + title.slice(1)}</h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 my-6 min-w-full">
                    {
                        fields.map(field => (
                            <div key={field.id} className='flex flex-col gap-2'>
                                <label className='text-[16px] font-semibold text-black' htmlFor={field.id}>{field.label}</label>
                                {field.inputType === 'file' ? (
                                    <input className='min-w-full border hover:cursor-pointer hover:ring-1 hover:ring-[#4F46E5] border-gray-300 bg-white rounded-xl text-sm py-3 px-4'
                                        type="file"
                                        id={field.id}
                                        onChange={(e) => field.setter(e.target.files?.[0] ?? null)}
                                        required={field.isRequire} />
                                ) : (
                                    <input className='min-w-full border border-gray-300 bg-white rounded-xl text-sm py-3 px-4'
                                        type={field.inputType}
                                        id={field.id}
                                        value={field.value}
                                        onChange={(e) => field.setter(e.target.value)}
                                        placeholder={field.placeholder ?? ""}
                                        required={field.isRequire} />
                                )}
                            </div>
                        ))
                    }

                    {error !== "" ? (
                        <div role="alert" className='p-3.5 bg-red-100 border border-red-900 text-red-900 w-full rounded-xl flex flex-row gap-2 items-center'>
                            <img className='w-7 h-7' src={errorImg} alt="" />
                            <span>{error}</span>
                        </div>
                    ) : null}

                    <button type="submit" disabled={isLoading} className='bg-[#ffcb57] mt-2 hover:bg-[#d5a94a] hover:cursor-pointer disabled:opacity-60 disabled:cursor-wait p-2.5 px-3 text-black hover:text-white rounded-lg'>
                        {isLoading ? "Chargement..." : isRegistration ? "S'inscrire" : "Se connecter"}
                    </button>

                    <div className='flex flex-row items-center gap-4'>
                        <div className='w-full bg-gray-300 h-0.25'></div>
                        <p>ou</p>
                        <div className='w-full bg-gray-300 h-0.25'></div>
                    </div>

                    <button type="button" onClick={() => navigate(isRegistration ? '/login' : '/registration')} className='bg-white hover:bg-slate-100 hover:cursor-pointer border border-gray-300 p-2.5 px-3 text-black rounded-lg'>
                        {isRegistration ? "Se connecter" : "S'inscrire"}
                    </button>
                </form>
            </div>
        </div>
    )
}
