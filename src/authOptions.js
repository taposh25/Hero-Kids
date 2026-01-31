import CredentialsProvider from "next-auth/providers/credentials";
import { loginUser } from "./actions/server/auth";
import GoogleProvider from "next-auth/providers/google";


export const authOptions = {
  
  providers: [
   
    CredentialsProvider({
    
    name: "Credentials",
    
    credentials: {
      // username: { label: "Username", type: "text", placeholder: "jsmith" },
      // password: { label: "Password", type: "password" }
    },
    async authorize(credentials, req) {
      // console.log(credentials)
       
      const user = await loginUser(credentials);
      return user;
        // return null;

       
      },
    
  }),

  GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET
  })
    
  ],

  callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    console.log()
    return true
  },
  // async redirect({ url, baseUrl }) {
  //   return baseUrl
  // },
  // async session({ session, token, user }) {
  //   return session
  // },
  // async jwt({ token, user, account, profile, isNewUser }) {
  //   return token
  // }
},
};
