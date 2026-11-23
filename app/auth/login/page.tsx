import SignInForm from "@/app/components/layouts/SignInForm";
import ButtonSignIn from "@/app/components/ui/ButtonSignIn";
import { FaGithub } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

export default function Login() {
  return (
    <>
      <SignInForm />
      <div className="mt-5 flex flex-col items-center justify-center gap-3">
        <ButtonSignIn styles="bg-blue-500 hover:bg-blue-700" provider="github">
          <FaGithub />
          Login con Github
        </ButtonSignIn>
        <ButtonSignIn styles="bg-blue-500 hover:bg-blue-700" provider="google">
          <FaGoogle />
          Login con Google
        </ButtonSignIn>
        <ButtonSignIn
          styles="bg-blue-500 hover:bg-blue-700"
          provider="facebook"
        >
          <FaFacebook />
          Login con Facebook
        </ButtonSignIn>
      </div>
    </>
  );
}
