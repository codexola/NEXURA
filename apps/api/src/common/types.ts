export interface AuthMembership {
  companyId: string;
  roleKey: string;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  isSuperAdmin: boolean;
  memberships: AuthMembership[];
}

export interface JwtPayload {
  sub: string;
  email: string;
  name: string;
  isSuperAdmin: boolean;
  memberships: AuthMembership[];
}
