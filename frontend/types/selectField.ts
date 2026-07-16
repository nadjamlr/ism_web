export type SelectFieldProps = {
    label: string;
    name?: string;
    options: string[];
    required?: boolean;
    value?: string;
    onChange?: (value: string) => void;
    showError?: boolean;
}
