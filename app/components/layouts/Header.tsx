import NavBar from "./NavBar";
import Link from "next/link";

export default async function Header() {
  return (
    <header className="py-2 px-5 flex items-center justify-between">
      <Link href="/">
        <h1 className="text-2xl font-bold">My App</h1>
      </Link>
      <NavBar />
    </header>
  );
}
