import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { education } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const educations = await db
		.select()
		.from(education)
		.where(eq(education.userId, session.user.id))
		.orderBy(desc(education.order));

	return NextResponse.json({ educations });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { educations } = body;

		if (!Array.isArray(educations)) {
			return NextResponse.json(
				{ error: "educations must be an array" },
				{ status: 400 }
			);
		}

		await db.delete(education).where(eq(education.userId, session.user.id));

		const result = [];
		for (let i = 0; i < educations.length; i++) {
			const edu = educations[i];

			if (!edu.institution || !edu.degree || !edu.startDate) {
				continue;
			}

			const inserted = await db
				.insert(education)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					institution: edu.institution,
					degree: edu.degree,
					startDate: edu.startDate,
					endDate: edu.endDate || null,
					description: edu.description || null,
					order: i,
				})
				.returning();

			result.push(inserted[0]);
		}

		return NextResponse.json({ educations: result });
	} catch (error) {
		console.error("Education update error:", error);
		return NextResponse.json(
			{ error: "Failed to update education" },
			{ status: 500 }
		);
	}
}

export async function DELETE(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const { searchParams } = new URL(req.url);
		const id = searchParams.get("id");

		if (!id) {
			return NextResponse.json({ error: "ID is required" }, { status: 400 });
		}

		await db
			.delete(education)
			.where(and(eq(education.id, id), eq(education.userId, session.user.id)));

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Education delete error:", error);
		return NextResponse.json(
			{ error: "Failed to delete education" },
			{ status: 500 }
		);
	}
}
