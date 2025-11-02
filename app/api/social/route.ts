import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { socialLinks } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const userSocial = await db
		.select()
		.from(socialLinks)
		.where(eq(socialLinks.userId, session.user.id))
		.limit(1);

	if (userSocial.length === 0) {
		return NextResponse.json({ social: null });
	}

	return NextResponse.json({ social: userSocial[0] });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { linkedin, instagram, tiktok, github, x } = body;

		const existingSocial = await db
			.select()
			.from(socialLinks)
			.where(eq(socialLinks.userId, session.user.id))
			.limit(1);

		let result;
		if (existingSocial.length > 0) {
			result = await db
				.update(socialLinks)
				.set({
					linkedin: linkedin || null,
					instagram: instagram || null,
					tiktok: tiktok || null,
					github: github || null,
					x: x || null,
				})
				.where(eq(socialLinks.userId, session.user.id))
				.returning();
		} else {
			result = await db
				.insert(socialLinks)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					linkedin: linkedin || null,
					instagram: instagram || null,
					tiktok: tiktok || null,
					github: github || null,
					x: x || null,
				})
				.returning();
		}

		return NextResponse.json({ social: result[0] });
	} catch (error) {
		console.error("Social links update error:", error);
		return NextResponse.json(
			{ error: "Failed to update social links" },
			{ status: 500 }
		);
	}
}
