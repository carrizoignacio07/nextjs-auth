import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import ButtonSignout from "../ui/ButtonSignOut";

export async function NavBar() {
  const session = await getServerSession(authOptions);
  return (
    <nav className="p-4 flex items-center justify-between gap-5">
      {!session?.user ? (
        <>
          <Link href="/auth/signin">Sign In</Link>
          <Link href="/auth/register">Register</Link>
        </>
      ) : (
        <>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/dashboard/profile">Profile</Link>
          <ButtonSignout />
        </>
      )}
    </nav>
  );
}

export default NavBar;
