"use client";

import { Experience } from "@/components/edit/Experience";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import Link from "next/link";
import { useState, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";

export interface ExperienceData {
	id?: string;
	activityName: string;
	date: string;
	duration: string;
	location: string;
	description: string;
	giverName: string;
	giverPosition: string;
}

export default function ExperiencePage() {
	const router = useRouter();
	const [saving, setSaving] = useState(false);
	const [experience, setExperience] = useState<ExperienceData>({
		activityName: "",
		date: "",
		duration: "",
		location: "",
		description: "",
		giverName: "",
		giverPosition: "",
	});

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			if (
				experience.activityName &&
				experience.date &&
				experience.duration &&
				experience.location &&
				experience.description &&
				experience.giverName &&
				experience.giverPosition
			) {
				const res = await axios.get("/api/experience");
				const existingExperiences = res.data.experiences || [];

				await axios.post("/api/experience", {
					experiences: [...existingExperiences, experience],
				});

				toast.success("Kogemus salvestatud!");
				router.push("/edit/experience/reflection");
			} else {
				toast.error("Palun täida kõik väljad");
			}
		} catch (error: unknown) {
			console.error("Failed to save data:", error);
			let errorMessage = "Kogemuse salvestamine ebaõnnestus";
			if (axios.isAxiosError(error) && error.response?.data?.error) {
				errorMessage = error.response.data.error;
			}
			toast.error(errorMessage);
		} finally {
			setSaving(false);
		}
	};

	return (
		<main>
			<div className="w-full max-w-2xl mx-auto py-20 px-4">
				<form onSubmit={handleSubmit}>
					<FieldGroup>
						<Experience experience={experience} setExperience={setExperience} />

						<Field orientation="horizontal">
							<Button type="submit" disabled={saving}>
								{saving ? "Reflekteerime..." : "Reflekteeri"}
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
