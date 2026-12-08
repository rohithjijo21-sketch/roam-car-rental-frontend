export type VehicleCategory =
    | "Weekend-ready"
    | "Easy around town"
    | "Make it memorable";

export type Vehicle = {
    id: number;
    name: string;
    category: VehicleCategory;
    badge: string;
    color: string;
    windowColor: string;
    backgroundColor: string;
    pricePerDay: number;
    seats: number;
    transmission: string;
};