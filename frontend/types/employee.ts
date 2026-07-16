export type EmployeeProps = {
    firstName: string;
    lastName: string;
    position: string;
    contact: {
        email: string;
        phone: string;
    }
    image?: string;
}