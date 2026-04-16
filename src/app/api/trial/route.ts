import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2),
  age: z.string(),
  phone: z.string().min(8),
  email: z.string().email(),
  lineId: z.string().optional(),
  language: z.enum(["en", "zh"]).default("en"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    await prisma.trialMember.create({
      data: {
        name: data.name,
        age: parseInt(data.age),
        phone: data.phone,
        email: data.email,
        lineId: data.lineId,
        language: data.language,
      },
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0].message }, { status: 400 });
    }
    console.error("Trial signup error:", e);
    return NextResponse.json({ error: "Failed to submit trial request" }, { status: 500 });
  }
}
