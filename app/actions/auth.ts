"use server";

//server side actions for auth, we can also put this in a separate file and import it here, but for simplicity we will put it here

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function signUpAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    await auth.api.signUpEmail({
        body: {
            email,
            password,
            name,
        },
    });
    //assume its validated


    redirect("/");
}

//diff endpoints
export async function signInAction(formData: FormData) {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    await auth.api.signInEmail({
        body: {
            email,
            password,
        },
    });
    //assume its validated


    redirect("/");
}

export async function signOutAction(formData: FormData) {
    await auth.api.signOut({
        headers: await headers()
    });
    //assume its validated


    redirect("/");
}
