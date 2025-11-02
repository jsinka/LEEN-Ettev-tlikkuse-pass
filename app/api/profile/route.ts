import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { profile } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const userProfile = await db
		.select()
		.from(profile)
		.where(eq(profile.userId, session.user.id))
		.limit(1);

	if (userProfile.length === 0) {
		return NextResponse.json({ profile: null });
	}

	return NextResponse.json({ profile: userProfile[0] });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { fullName, email, phone, address, birthYear, about } = body;

		if (!fullName || !email || !phone || !address || !birthYear || !about) {
			return NextResponse.json(
				{ error: "All fields are required" },
				{ status: 400 }
			);
		}

		const existingProfile = await db
			.select()
			.from(profile)
			.where(eq(profile.userId, session.user.id))
			.limit(1);

		let result;
		if (existingProfile.length > 0) {
			result = await db
				.update(profile)
				.set({
					fullName,
					email,
					phone,
					address,
					birthYear: Number.parseInt(birthYear),
					about,
				})
				.where(eq(profile.userId, session.user.id))
				.returning();
		} else {
			result = await db
				.insert(profile)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					fullName,
					email,
					phone,
					address,
					birthYear: Number.parseInt(birthYear),
					about,
				})
				.returning();
		}

		return NextResponse.json({ profile: result[0] });
	} catch (error) {
		console.error("Profile update error:", error);
		return NextResponse.json(
			{ error: "Failed to update profile" },
			{ status: 500 }
		);
	}
}
