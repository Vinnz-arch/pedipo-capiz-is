import { ApiHandler } from "../api/ApiHandler";
import type { PaginatedResponse, User } from "./UserServices";

export interface UserInvitation {
  id: number;
  token: string;
  email: string | null;
  role: "user" | "staff";
  invited_by_type: "admin" | "staff" | null;
  invited_by_id: number | null;
  expires_at: string;
  used_at: string | null;
  used_by_id: number | null;
  status: "pending" | "completed" | "expired" | "revoked";
  computed_status?: "pending" | "completed" | "expired" | "revoked";
  registration_url?: string;
  created_at: string;
  updated_at: string;
  used_by_user?: {
    id: number;
    fullname: string;
    username: string;
    email: string;
  } | null;
}

export interface VerifyTokenResponse {
  valid: boolean;
  email: string | null;
  role: "user" | "staff";
  expires_at: string;
  message?: string;
}

export interface RegisterResponse {
  message: string;
  access_token: string;
  token_type: string;
  user: User;
  client?: User;
}

export const InvitationService = {
  /**
   * Fetch all invitations (Admin & Staff)
   */
  getAll: async (status: string = "all", page: number = 1, perPage: number = 15) => {
    const params = new URLSearchParams({
      page: String(page),
      per_page: String(perPage),
    });
    if (status && status !== "all") {
      params.set("status", status);
    }
    return await ApiHandler.get<PaginatedResponse<UserInvitation>>(`/v1/invitations?${params.toString()}`);
  },

  /**
   * Generate a new registration invitation link (Admin & Staff)
   */
  generate: async (data: { email?: string; role: "user" | "staff"; expires_in_hours?: number }) => {
    return await ApiHandler.post<{
      message: string;
      invitation: UserInvitation;
      registration_url: string;
    }>("/v1/invitations", data, "Registration link generated successfully.");
  },

  /**
   * Revoke an active invitation link
   */
  revoke: async (id: number) => {
    return await ApiHandler.delete<{ message: string; invitation: UserInvitation }>(
      `/v1/invitations/${id}`,
      "Registration link revoked successfully."
    );
  },

  /**
   * Verify an invitation token publicly
   */
  verify: async (token: string) => {
    return await ApiHandler.get<VerifyTokenResponse>(`/v1/invitations/verify?token=${encodeURIComponent(token)}`);
  },

  /**
   * Complete registration using a verified invitation link
   */
  register: async (payload: {
    token: string;
    fullname: string;
    username: string;
    email: string;
    password: string;
    password_confirmation: string;
  }) => {
    const data = await ApiHandler.post<RegisterResponse>(
      "/v1/invitations/register",
      payload,
      "Account created successfully! Welcome to PEDIPO Capiz."
    );

    // If it's a portal user, store the token in client_token
    if (data.user?.role === "staff") {
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
    } else {
      localStorage.setItem("client_token", data.access_token);
      localStorage.setItem("client_user", JSON.stringify(data.user || data.client));
    }

    return data;
  },
};
