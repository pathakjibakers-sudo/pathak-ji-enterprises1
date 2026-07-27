import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PartnerInquiry {
    id: bigint;
    investmentCapacity: string;
    city: string;
    name: string;
    submittedAt: bigint;
    district: string;
    message: string;
    phone: string;
}
export interface UserProfile {
    name: string;
    email: string;
    phone: string;
}
export interface AgentWithoutPassword {
    id: string;
    region: string;
    name: string;
    photoUrl: string;
    mobile: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    /**
     * / Agent login - returns agent info without password if credentials are valid
     */
    agentLogin(agentId: string, password: string): Promise<AgentWithoutPassword | null>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    /**
     * / Get all agents without exposing passwords
     */
    getAllAgents(): Promise<Array<AgentWithoutPassword>>;
    /**
     * / Get the caller's user profile
     */
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    /**
     * / Get all partner inquiries (admin only)
     */
    getPartnerInquiries(): Promise<Array<PartnerInquiry>>;
    /**
     * / Get a specific user's profile (admin or self only)
     */
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    /**
     * / Initialize with default agents (admin only)
     */
    initializeAgents(): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
    /**
     * / Save the caller's user profile
     */
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    /**
     * / Submit a new partner inquiry
     */
    submitPartnerInquiry(name: string, city: string, district: string, phone: string, investmentCapacity: string, message: string): Promise<bigint>;
}
