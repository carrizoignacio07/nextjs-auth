"use client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";

type RegisterForm = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>();
  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    if (data.password !== data.confirmPassword) {
      return alert("Passwords do not match");
    }

    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        username: data.username,
        email: data.email,
        password: data.password,
      }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.ok) {
      router.push("/auth/login");
    }
  });

  return (
    <form onSubmit={onSubmit} className="w-1/4">
      <h1 className="text-center text-slate-200 font-bold text-4xl mb-4">
        Register
      </h1>

      <label
        htmlFor="username"
        className="text-white-700 font-medium mb-2 block text-base"
      >
        Username:
      </label>
      <input
        type="text"
        {...register("username", {
          required: {
            value: true,
            message: "Username is required",
          },
        })}
        className="p-3 rounded-xl block mb-2 bg-slate-900 text-slate-300 w-full"
        placeholder="johndoe123"
      />

      {errors.username && (
        <span className="text-red-500 text-xs">{errors.username.message}</span>
      )}

      <label
        htmlFor="email"
        className="text-white-700 font-medium mb-2 block text-base"
      >
        Email:
      </label>
      <input
        type="email"
        {...register("email", {
          required: {
            value: true,
            message: "Email is required",
          },
        })}
        className="p-3 rounded-xl block mb-2 bg-slate-900 text-slate-300 w-full"
        placeholder="johndoe123@email.com"
      />
      {errors.email && (
        <span className="text-red-500 text-xs">{errors.email.message}</span>
      )}

      <label
        htmlFor="password"
        className="text-white-700 font-medium mb-2 block text-base"
      >
        Password:
      </label>
      <input
        type="password"
        {...register("password", {
          required: {
            value: true,
            message: "Password is required",
          },
        })}
        className="p-3 rounded-xl block mb-2 bg-slate-900 text-slate-300 w-full"
        placeholder="********"
      />
      {errors.password && (
        <span className="text-red-500 text-sm">{errors.password.message}</span>
      )}

      <label
        htmlFor="confirmPassword"
        className="text-white-700 font-medium mb-2 block text-base"
      >
        Confirm Password:
      </label>
      <input
        type="password"
        {...register("confirmPassword", {
          required: {
            value: true,
            message: "Confirm Password is required",
          },
        })}
        className="p-3 rounded-xl block mb-2 bg-slate-900 text-slate-300 w-full"
        placeholder="********"
      />
      {errors.confirmPassword && (
        <span className="text-red-500 text-sm">
          {errors.confirmPassword.message}
        </span>
      )}

      <button className="w-full rounded-3xl bg-blue-500 text-white p-3 cursor-pointer mt-2">
        Register
      </button>
    </form>
  );
}
