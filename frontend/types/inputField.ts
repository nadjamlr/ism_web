export type InputFieldProps = {
    label: string;
    name?: string;
    type?: string;
    required?: boolean;
    multiline?: boolean;
    value?: string;
    onChange?: (value: string) => void;
    error?: string;
    showError?: boolean;
}
