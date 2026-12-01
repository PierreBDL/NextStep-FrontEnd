interface BaseField {
    label: string
    id: string
    placeholder?: string
    isRequire: boolean
}

export interface TextFieldTemplate extends BaseField {
    inputType: 'text' | 'email' | 'password'
    value: string
    setter: (value: string) => void
}

export interface FileFieldTemplate extends BaseField {
    inputType: 'file'
    setter: (file: File | null) => void
}

export type FormFieldTemplate = TextFieldTemplate | FileFieldTemplate
