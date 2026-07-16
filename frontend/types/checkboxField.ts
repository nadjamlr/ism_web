export type CheckboxFieldProps = {
    label: string;
    name?: string;
    required?: boolean;
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    showError?: boolean;
}
