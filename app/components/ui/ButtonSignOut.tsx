"use client";
import { signOut } from "next-auth/react";

function ButtonSignout() {
  return (
    <button
      onClick={async () => {
        await signOut({
          callbackUrl: "/",
        });
      }}
      className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full cursor-pointer"
    >
      Log Out
    </button>
  );
}
export default ButtonSignout;
