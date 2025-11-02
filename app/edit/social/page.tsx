"use client";

import { SocialMedia } from "@/components/edit/SocialMedia";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";

interface SocialData {
	linkedin: string;
	instagram: string;
	tiktok: string;
	github: string;
	x: string;
}

export default function SocialPage() {
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [social, setSocial] = useState<SocialData>({
		linkedin: "",
		instagram: "",
		tiktok: "",
		github: "",
		x: "",
	});

	useEffect(() => {
		fetchSocial();
	}, []);

	const fetchSocial = async () => {
		try {
			const { data } = await axios.get("/api/social");

			if (data.social) {
				setSocial({
					linkedin: data.social.linkedin || "",
					instagram: data.social.instagram || "",
					tiktok: data.social.tiktok || "",
					github: data.social.github || "",
					x: data.social.x || "",
				});
			}
		} catch (error) {
			console.error("Failed to fetch social links:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			await axios.post("/api/social", social);
			toast.success("Sotsiaalmeedia lingid salvestatud!");
		} catch (error: unknown) {
			console.error("Failed to save social links:", error);
			let errorMessage = "Sotsiaalmeedia linkide salvestamine ebaõnnestus";
			if (axios.isAxiosError(error) && error.response?.data?.error) {
				errorMessage = error.response.data.error;
			}
			toast.error(errorMessage);
		} finally {
			setSaving(false);
		}
	};

	if (loading) {
		return (
			<main>
				<div className="w-full max-w-2xl mx-auto py-20 px-4">
					<div className="space-y-6">
						<Skeleton className="h-10 w-full" />
						<Skeleton className="h-10 w-full" />
						<Skeleton className="h-10 w-full" />
						<Skeleton className="h-10 w-full" />
						<Skeleton className="h-10 w-full" />
						<div className="flex gap-4">
							<Skeleton className="h-10 w-32" />
							<Skeleton className="h-10 w-32" />
						</div>
					</div>
				</div>
			</main>
		);
	}

	return (
		<main>
			<div className="w-full max-w-2xl mx-auto py-20 px-4">
				<form onSubmit={handleSubmit}>
					<FieldGroup>
						<SocialMedia social={social} setSocial={setSocial} />

						<Field orientation="horizontal">
							<Button type="submit" disabled={saving}>
								{saving ? "Salvestan..." : "Salvesta"}
							</Button>
							<Link href="/">
								<Button variant="outline" type="button">
									Tühista
								</Button>
							</Link>
						</Field>
					</FieldGroup>
				</form>
			</div>
		</main>
	);
}
