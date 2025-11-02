"use client";

import { Languages } from "@/components/edit/Languages";
import { Skills } from "@/components/edit/Skills";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSeparator } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";

interface SkillsData {
	skills: string;
	languages: string;
}

export default function SkillsPage() {
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [skillsData, setSkillsData] = useState<SkillsData>({
		skills: "",
		languages: "",
	});

	useEffect(() => {
		fetchSkills();
	}, []);

	const fetchSkills = async () => {
		try {
			const { data } = await axios.get("/api/skills");

			if (data.skills) {
				setSkillsData({
					skills: data.skills.skills,
					languages: data.skills.languages,
				});
			}
		} catch (error) {
			console.error("Failed to fetch skills:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			await axios.post("/api/skills", skillsData);
			toast.success("Oskused ja keeled salvestatud!");
		} catch (error: unknown) {
			console.error("Failed to save skills:", error);
			let errorMessage = "Oskuste ja keelte salvestamine ebaõnnestus";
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
						<Skeleton className="h-32 w-full" />
						<Skeleton className="h-px w-full" />
						<Skeleton className="h-32 w-full" />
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
						<Skills skillsData={skillsData} setSkillsData={setSkillsData} />
						<FieldSeparator />
						<Languages skillsData={skillsData} setSkillsData={setSkillsData} />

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
