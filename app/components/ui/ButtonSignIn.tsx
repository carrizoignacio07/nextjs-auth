"use client";
import { signIn } from "next-auth/react";
import type { ButtonProps } from "@/app/types/index";

export default function ButtonSignIn(props: ButtonProps) {
  const { provider } = props;
  return (
    <button
      onClick={() => {
        signIn(provider, {
          callbackUrl: "/dashboard",
          redirect: false,
        });
      }}
      className={`min-w-fit flex justify-center items-center gap-3 text-white font-bold py-2 px-4 rounded-full text-nowrap cursor-pointer ${props.styles}`}
    >
      {props.children}
    </button>
  );
}
