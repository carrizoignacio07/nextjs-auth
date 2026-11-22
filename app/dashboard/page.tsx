import Link from "next/link";
import { getServerSession } from "next-auth";
import Image from "next/image";
import ButtonSignout from "../components/ui/ButtonSignOut";
import ButtonSignIn from "../components/ui/ButtonSignIn";

export default async function Dashboard() {
  // const { data: session } = useSession();
  const session = await getServerSession();
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">
        Welcome to the Dashboard Page
      </h1>
      {session?.user ? (
        <div className="flex gap-x-2 items-center">
          <Link href="/dashboard">Dashboard</Link>
          <p>
            {session?.user?.name} {session?.user?.email}
          </p>
          <Image
            width={500}
            height={500}
            src={session?.user?.image || ""}
            alt={session.user.name!}
            className="w-10 h-10 rounded-full cursor-pointer"
          />
          <ButtonSignout />
        </div>
      ) : (
        <ButtonSignIn />
      )}
    </>
  );
}
