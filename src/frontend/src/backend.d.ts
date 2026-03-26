import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Project {
    id: bigint;
    title: string;
    year: bigint;
    category: string;
    location: string;
}
export interface Service {
    name: string;
    description: string;
}
export interface backendInterface {
    getAllProjects(): Promise<Array<Project>>;
    getAllServices(): Promise<Array<Service>>;
}
