import NextAuth, { type DefaultSession } from "next-auth";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      username: string;
    } & DefaultSession["user"];
  }
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  // NextAuth v5 reads AUTH_SECRET by default; we also honor NEXTAUTH_SECRET.
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  trustHost: true,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) {
        return false;
      }

      try {
        // Lazy-load DB + model so the Edge middleware bundle stays clean.
        const { connectToDatabase } = await import("@/lib/mongodb");
        const { default: User } = await import("@/models/User");

        await connectToDatabase();

        const existing = await User.findOne({ email: user.email });
        if (!existing) {
          const base = slugify(
            user.name ?? user.email.split("@")[0] ?? "user"
          );
          let username = base || `user-${Date.now().toString(36)}`;

          // Guarantee a unique username.
          let suffix = 0;
          // eslint-disable-next-line no-await-in-loop
          while (await User.findOne({ username })) {
            suffix += 1;
            username = `${base}-${suffix}`;
          }

          await User.create({
            name: user.name ?? "Developer",
            email: user.email,
            avatar: user.image ?? "",
            username,
            bio: "",
            location: "",
            socialLinks: { github: "", linkedin: "", twitter: "", website: "" },
            skills: [],
          });
        }

        return true;
      } catch (error) {
        console.error("Sign-in database error:", error);
        return false;
      }
    },
    async jwt({ token, user }) {
      // On the first call (sign-in) or when the username is missing, hydrate
      // the token from the database record.
      if (user?.email || !token.username) {
        const email = user?.email ?? token.email;
        if (email) {
          const { connectToDatabase } = await import("@/lib/mongodb");
          const { default: User } = await import("@/models/User");
          await connectToDatabase();
          const dbUser = await User.findOne({ email });
          if (dbUser) {
            token.id = dbUser._id.toString();
            token.username = dbUser.username;
          }
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.id as string | undefined) ?? "";
        session.user.username = (token.username as string | undefined) ?? "";
      }
      return session;
    },
  },
});
