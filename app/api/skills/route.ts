import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { skills } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const userSkills = await db
		.select()
		.from(skills)
		.where(eq(skills.userId, session.user.id))
		.limit(1);

	if (userSkills.length === 0) {
		return NextResponse.json({ skills: null });
	}

	return NextResponse.json({ skills: userSkills[0] });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { skills: skillsText, languages } = body;

		if (!skillsText || !languages) {
			return NextResponse.json(
				{ error: "Skills and languages are required" },
				{ status: 400 }
			);
		}

		const existingSkills = await db
			.select()
			.from(skills)
			.where(eq(skills.userId, session.user.id))
			.limit(1);

		let result;
		if (existingSkills.length > 0) {
			result = await db
				.update(skills)
				.set({
					skills: skillsText,
					languages,
				})
				.where(eq(skills.userId, session.user.id))
				.returning();
		} else {
			result = await db
				.insert(skills)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					skills: skillsText,
					languages,
				})
				.returning();
		}

		return NextResponse.json({ skills: result[0] });
	} catch (error) {
		console.error("Skills update error:", error);
		return NextResponse.json(
			{ error: "Failed to update skills" },
			{ status: 500 }
		);
	}
}
