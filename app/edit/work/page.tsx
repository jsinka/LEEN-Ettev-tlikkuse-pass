"use client";

import { Education } from "@/components/edit/Education";
import { WorkExperience } from "@/components/edit/WorkExperience";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSeparator } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";

export interface WorkExperienceData {
	id?: string;
	company: string;
	position: string;
	startDate: string;
	endDate: string;
	description: string;
}

export interface EducationData {
	id?: string;
	institution: string;
	degree: string;
	startDate: string;
	endDate: string;
	description: string;
}

export default function ExperiencePage() {
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [workExperiences, setWorkExperiences] = useState<WorkExperienceData[]>([
		{ company: "", position: "", startDate: "", endDate: "", description: "" },
	]);
	const [educations, setEducations] = useState<EducationData[]>([
		{
			institution: "",
			degree: "",
			startDate: "",
			endDate: "",
			description: "",
		},
	]);

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		try {
			const [workRes, eduRes] = await Promise.all([
				axios.get("/api/work-experience"),
				axios.get("/api/education"),
			]);

			const workData = workRes.data;
			const eduData = eduRes.data;

			if (workData.workExperiences && workData.workExperiences.length > 0) {
				setWorkExperiences(
					workData.workExperiences.map((exp: any) => ({
						id: exp.id,
						company: exp.company,
						position: exp.position,
						startDate: exp.startDate,
						endDate: exp.endDate || "",
						description: exp.description,
					}))
				);
			}

			if (eduData.educations && eduData.educations.length > 0) {
				setEducations(
					eduData.educations.map((edu: any) => ({
						id: edu.id,
						institution: edu.institution,
						degree: edu.degree,
						startDate: edu.startDate,
						endDate: edu.endDate || "",
						description: edu.description || "",
					}))
				);
			}
		} catch (error) {
			console.error("Failed to fetch data:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleDeleteWorkExperience = async (id: string) => {
		try {
			await axios.delete(`/api/work-experience?id=${id}`);
			toast.success("Töökogemus kustutatud!");
		} catch (error) {
			console.error("Failed to delete work experience:", error);
			toast.error("Töökogemuse kustutamine ebaõnnestus");
			throw error;
		}
	};

	const handleDeleteEducation = async (id: string) => {
		try {
			await axios.delete(`/api/education?id=${id}`);
			toast.success("Haridus kustutatud!");
		} catch (error) {
			console.error("Failed to delete education:", error);
			toast.error("Hariduse kustutamine ebaõnnestus");
			throw error;
		}
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			const validWorkExperiences = workExperiences.filter(
				(exp) => exp.company && exp.position && exp.startDate && exp.description
			);
			const validEducations = educations.filter(
				(edu) => edu.institution && edu.degree && edu.startDate
			);

			await Promise.all([
				axios.post("/api/work-experience", {
					workExperiences: validWorkExperiences,
				}),
				axios.post("/api/education", { educations: validEducations }),
			]);

			toast.success("Töökogemus ja haridus salvestatud!");
		} catch (error: unknown) {
			console.error("Failed to save data:", error);
			let errorMessage = "Töökogemuse ja hariduse salvestamine ebaõnnestus";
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
						<div className="p-4 border rounded-lg space-y-4">
							<Skeleton className="h-6 w-32" />
							<Skeleton className="h-10 w-full" />
							<Skeleton className="h-10 w-full" />
							<div className="grid grid-cols-2 gap-4">
								<Skeleton className="h-10 w-full" />
								<Skeleton className="h-10 w-full" />
							</div>
							<Skeleton className="h-24 w-full" />
						</div>
						<Skeleton className="h-px w-full" />
						<div className="p-4 border rounded-lg space-y-4">
							<Skeleton className="h-6 w-32" />
							<Skeleton className="h-10 w-full" />
							<Skeleton className="h-10 w-full" />
							<div className="grid grid-cols-2 gap-4">
								<Skeleton className="h-10 w-full" />
								<Skeleton className="h-10 w-full" />
							</div>
							<Skeleton className="h-24 w-full" />
						</div>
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
						<WorkExperience
							workExperiences={workExperiences}
							setWorkExperiences={setWorkExperiences}
							onDelete={handleDeleteWorkExperience}
						/>
						<FieldSeparator />
						<Education
							educations={educations}
							setEducations={setEducations}
							onDelete={handleDeleteEducation}
						/>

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
