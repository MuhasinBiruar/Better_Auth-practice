import { betterAuth } from "better-auth";
import {bearer} from "better-auth/plugins";
import {pool} from "./db";
import {nextCookies} from "better-auth/next-js";

export const auth = betterAuth({
   database:pool,
   emailAndPassword: { 
    enabled: true, 
  }, 
  plugins: [nextCookies()],
})




//sample from sir


// export const authOptions = {
//   database:pool,
//   user:{
//     modelName: "users",
//     additionalFields:{
//       active:{
//         type: "boolean",
//       },
//     },
//   },
//   session: {modelName: "sessions"},
//   account: {modelName: "accounts"},
//   verification: {modelName: "verifications"},

//   emailAndPassword:{
//     enabled: true,
//   },

//   plugins: [
//     bearer()
//   ],

//   secret: process.env.BETTER_AUTH_SECRET,
// } satisfies BetterAuthOptions;

// export const auth = betterAuth(authOptions);
