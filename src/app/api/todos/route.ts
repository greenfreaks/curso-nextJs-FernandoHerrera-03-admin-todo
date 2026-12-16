import { NextResponse } from "next/server";
import prisma from "../../lib/prisma";

export async function GET(request: Request) {
  const {searchParams} = new URL(request.url);
  const take = Number(searchParams.get("take") ?? '10'); //El  Numberdel principio, es un equivalente a parseInt
  const skip = Number(searchParams.get("skip") ?? '0');

  if(isNaN(take)) return NextResponse.json({ message: "take tiene que ser un número" }, { status: 400 });

  if(isNaN(skip)) return NextResponse.json({ message: "skip tiene que ser un número" }, { status: 400 });

  const todos = await prisma.todo.findMany({
    take,
    skip
  });
  return NextResponse.json(todos);
}
