import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { workExperience } from "@/db/schema";
import { eq, and, desc } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function GET(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	const experiences = await db
		.select()
		.from(workExperience)
		.where(eq(workExperience.userId, session.user.id))
		.orderBy(desc(workExperience.order));

	return NextResponse.json({ workExperiences: experiences });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { workExperiences } = body;

		if (!Array.isArray(workExperiences)) {
			return NextResponse.json(
				{ error: "workExperiences must be an array" },
				{ status: 400 }
			);
		}

		await db
			.delete(workExperience)
			.where(eq(workExperience.userId, session.user.id));

		const result = [];
		for (let i = 0; i < workExperiences.length; i++) {
			const exp = workExperiences[i];

			if (!exp.company || !exp.position || !exp.startDate || !exp.description) {
				continue;
			}

			const inserted = await db
				.insert(workExperience)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					company: exp.company,
					position: exp.position,
					startDate: exp.startDate,
					endDate: exp.endDate || null,
					description: exp.description,
					order: i,
				})
				.returning();

			result.push(inserted[0]);
		}

		return NextResponse.json({ workExperiences: result });
	} catch (error) {
		console.error("Work experience update error:", error);
		return NextResponse.json(
			{ error: "Failed to update work experience" },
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
			.delete(workExperience)
			.where(
				and(
					eq(workExperience.id, id),
					eq(workExperience.userId, session.user.id)
				)
			);

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Work experience delete error:", error);
		return NextResponse.json(
			{ error: "Failed to delete work experience" },
			{ status: 500 }
		);
	}
}
