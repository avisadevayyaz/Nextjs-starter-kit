export interface User {
  _id: string;
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Inactive" | string;
  profileUrl?: string;
  avatar?: string;
  location: string;
  country: string;
  ip: string;
  isBan: boolean;
  online: boolean;
  dob: string | number | null;
  gender: string | null;
  isBlink: boolean;
  createdAt: string;
}

export interface UserResponse {
  user: User[];
  totalPages: number;
  currentPage: number;
  totalDocuments: number;
}

export interface userisbanRequest {
  userId: string;
  adminId: string;
  isBan: boolean;
}

export interface getUsersRequest {
  page: number;
  limit: number;
  search?: string;
}
