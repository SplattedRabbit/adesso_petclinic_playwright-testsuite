export interface Owner {
    firstName: string;
    lastName: string;
    address: Address;
    phone: string;
    pets: Record<string, Pet>
}

export interface Address {
    street: string;
    city: string;
}

export interface Pet {
    name: string
    birthdate: string
    type: string
}

export type Owners = Record<string, Owner>;
