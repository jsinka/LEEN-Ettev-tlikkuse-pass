import { auth } from "@/lib/auth";
import { db } from "@/db/drizzle";
import { experience } from "@/db/schema";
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
		.from(experience)
		.where(eq(experience.userId, session.user.id))
		.orderBy(desc(experience.order));

	return NextResponse.json({ experiences });
}

export async function POST(req: NextRequest) {
	const session = await auth.api.getSession({ headers: req.headers });

	if (!session?.user) {
		return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
	}

	try {
		const body = await req.json();
		const { experiences } = body;

		if (!Array.isArray(experiences)) {
			return NextResponse.json(
				{ error: "experiences must be an array" },
				{ status: 400 }
			);
		}

		await db.delete(experience).where(eq(experience.userId, session.user.id));

		const result = [];
		for (let i = 0; i < experiences.length; i++) {
			const exp = experiences[i];

			if (
				!exp.activityName ||
				!exp.date ||
				!exp.duration ||
				!exp.location ||
				!exp.description ||
				!exp.giverName ||
				!exp.giverPosition
			) {
				continue;
			}

			const inserted = await db
				.insert(experience)
				.values({
					id: randomUUID(),
					userId: session.user.id,
					activityName: exp.activityName,
					date: exp.date,
					duration: exp.duration,
					location: exp.location,
					description: exp.description,
					giverName: exp.giverName,
					giverPosition: exp.giverPosition,
					whatYouDid: exp.whatYouDid || null,
					whatWentWell: exp.whatWentWell || null,
					whatYouLearned: exp.whatYouLearned || null,
					howToUseInFuture: exp.howToUseInFuture || null,
					order: i,
				})
				.returning();

			result.push(inserted[0]);
		}

		return NextResponse.json({ experiences: result });
	} catch (error) {
		console.error("Experience update error:", error);
		return NextResponse.json(
			{ error: "Failed to update experience" },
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
			.delete(experience)
			.where(
				and(eq(experience.id, id), eq(experience.userId, session.user.id))
			);

		return NextResponse.json({ success: true });
	} catch (error) {
		console.error("Experience delete error:", error);
		return NextResponse.json(
			{ error: "Failed to delete experience" },
			{ status: 500 }
		);
	}
}
