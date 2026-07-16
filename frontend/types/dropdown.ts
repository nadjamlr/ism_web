export type DropdownProps = {
    heading: string;
    subheadings: {
        label: string;
        link: string;
    }[];
    isActive: boolean;
}