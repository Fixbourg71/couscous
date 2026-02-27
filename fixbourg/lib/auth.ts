import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "./prisma";
import bcrypt from "bcryptjs";
import { UserRole } from "@prisma/client";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as any,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/signin",
    error: "/auth/error",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials");
        }

        const user = await prisma.user.findUnique({
          where: {
            email: credentials.email,
          },
        });

        if (!user || !user.password) {
          throw new Error("Invalid credentials");
        }

        if (!user.active) {
          throw new Error("Account is disabled");
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Invalid credentials");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
};

export const ROLE_PERMISSIONS = {
  [UserRole.ADMIN]: [
    "users:read",
    "users:write",
    "tickets:read",
    "tickets:write",
    "inventory:read",
    "inventory:write",
    "documents:read",
    "documents:write",
    "settings:read",
    "settings:write",
    "analytics:read",
  ],
  [UserRole.MANAGER]: [
    "users:read",
    "tickets:read",
    "tickets:write",
    "inventory:read",
    "inventory:write",
    "documents:read",
    "documents:write",
    "analytics:read",
  ],
  [UserRole.TECHNICIAN]: [
    "tickets:read",
    "tickets:write",
    "inventory:read",
    "documents:read",
  ],
  [UserRole.RECEPTION]: [
    "tickets:read",
    "tickets:write",
    "documents:read",
    "documents:write",
  ],
  [UserRole.ACCOUNTANT]: [
    "documents:read",
    "analytics:read",
  ],
  [UserRole.CLIENT]: [
    "tickets:read:own",
    "documents:read:own",
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) || false;
}
