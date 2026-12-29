/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db } from "@/src/prisma/db";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const userFound = await db.orm.public.User.where({
      email: data?.email,
    }).first();

    if (userFound) {
      return NextResponse.json(
        {
          message: "Email already exists",
        },
        {
          status: 400,
        },
      );
    }

    const usernameFound = await db.orm.public.User.where({
      email: data?.username,
    }).first();

    if (usernameFound) {
      return NextResponse.json(
        {
          message: "username already exists",
        },
        {
          status: 400,
        },
      );
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const newUser = await db.orm.public.User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      updatedAt: new Date(),
    });

    const { password = null, ...user } = newUser;

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Error",
      },
      {
        status: 500,
      },
    );
  }
}
