import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      organizationId: string;
      organizationName: string;
      role: "OWNER" | "ADMIN" | "EDITOR" | "VIEWER";
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    userId?: string;
    organizationId?: string;
    organizationName?: string;
    role?: "OWNER" | "ADMIN" | "EDITOR" | "VIEWER";
  }
}
