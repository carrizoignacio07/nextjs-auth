import { getServerSession } from "next-auth";
import Image from "next/image";
import ButtonSignout from "../../components/ui/ButtonSignOut";
import ButtonSignIn from "../../components/ui/ButtonSignIn";
import Link from "next/link";

async function ProfilePage() {
  "use cache";
  const session = await getServerSession();

  return (
    <>
      <div className="bg-slate-300 p-10 text-center">
        <h1>Bievenido {session?.user?.name}</h1>
        {session?.user ? (
          <div className="flex gap-x-2 items-center">
            <Link href="/dashboard">Dashboard</Link>
            <p>
              {session.user.name} {session.user.email}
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
      </div>
    </>
  );
}

export default ProfilePage;
