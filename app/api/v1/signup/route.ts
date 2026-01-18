export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/db";
import bcrypt from "bcrypt";
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const hashedPassword = await bcrypt.hash(body.password, 10);
    const userFound = await prisma.user.findFirst({
      where: {
        email: body.email,
      },
    });
    if (userFound) {
      return NextResponse.json({ msg: "user already exist" }, { status: 500 });
    } else {
      const userCreated = await prisma.user.create({
        data: {
          email: body.email,
          name: body.name,
          password: hashedPassword,
        },
      });
      if (userCreated) {
        return NextResponse.json(
          {
            message: "user created successfully",
            userCreated,
          },
          { status: 201 },
        );
      }
    }
  } catch (error) {
    return NextResponse.json(
      {
        message: "user created successfully",
      },
      { status: 500 },
    );
  }
}
