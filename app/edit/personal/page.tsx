"use client";

import { About } from "@/components/edit/About";
import { PersonalInfo } from "@/components/edit/PersonalInfo";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { useState, useEffect, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";

interface ProfileData {
	fullName: string;
	email: string;
	phone: string;
	address: string;
	birthYear: string;
	about: string;
}

export default function PersonalPage() {
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [profile, setProfile] = useState<ProfileData>({
		fullName: "",
		email: "",
		phone: "",
		address: "",
		birthYear: "",
		about: "",
	});

	useEffect(() => {
		fetchProfile();
	}, []);

	const fetchProfile = async () => {
		try {
			const { data } = await axios.get("/api/profile");

			if (data.profile) {
				setProfile({
					fullName: data.profile.fullName,
					email: data.profile.email,
					phone: data.profile.phone,
					address: data.profile.address,
					birthYear: data.profile.birthYear.toString(),
					about: data.profile.about,
				});
			}
		} catch (error) {
			console.error("Failed to fetch profile:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			await axios.post("/api/profile", profile);
			toast.success("Profiil salvestatud!");
		} catch (error: unknown) {
			console.error("Failed to save profile:", error);
			let errorMessage = "Profiili salvestamine ebaõnnestus";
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
						<PersonalInfo profile={profile} setProfile={setProfile} />
						<About profile={profile} setProfile={setProfile} />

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
