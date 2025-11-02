"use client";

import { Reflection, ReflectionData } from "@/components/edit/Reflection";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect, FormEvent } from "react";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSession } from "@/lib/auth-client";
import Link from "next/link";

export default function ReflectionPage() {
	const router = useRouter();
	const { data } = useSession();
	const session = data?.session;
	const [loading, setLoading] = useState(true);
	const [saving, setSaving] = useState(false);
	const [reflection, setReflection] = useState<ReflectionData>({
		whatYouDid: "",
		whatWentWell: "",
		whatYouLearned: "",
		howToUseInFuture: "",
	});

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		try {
			const res = await axios.get("/api/experience");
			const data = res.data;

			if (data.experiences && data.experiences.length > 0) {
				const exp = data.experiences[0];
				setReflection({
					whatYouDid: exp.whatYouDid || "",
					whatWentWell: exp.whatWentWell || "",
					whatYouLearned: exp.whatYouLearned || "",
					howToUseInFuture: exp.howToUseInFuture || "",
				});
			}
		} catch (error) {
			console.error("Failed to fetch data:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async (e: FormEvent) => {
		e.preventDefault();
		setSaving(true);

		try {
			const res = await axios.get("/api/experience");
			const data = res.data;

			if (data.experiences && data.experiences.length > 0) {
				// Get all experiences
				const allExperiences = data.experiences;

				// Update the most recent one (first in the array, since they're ordered by desc)
				const updatedExperiences = allExperiences.map(
					(exp: any, index: number) => {
						if (index === 0) {
							// Update the first (most recent) experience with reflection data
							return {
								...exp,
								whatYouDid: reflection.whatYouDid,
								whatWentWell: reflection.whatWentWell,
								whatYouLearned: reflection.whatYouLearned,
								howToUseInFuture: reflection.howToUseInFuture,
							};
						}
						return exp;
					}
				);

				await axios.post("/api/experience", {
					experiences: updatedExperiences,
				});

				toast.success("Refleksioon salvestatud!");
				if (session?.userId) {
					router.push(`/portfolio/${session.userId}`);
				} else {
					router.push("/");
				}
			} else {
				toast.error("Kogemust ei leitud");
			}
		} catch (error: unknown) {
			console.error("Failed to save data:", error);
			let errorMessage = "Refleksiooni salvestamine ebaõnnestus";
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
					<div className="mb-8">
						<Skeleton className="h-8 w-64 mb-2" />
						<Skeleton className="h-4 w-96" />
					</div>
					<div className="space-y-6">
						<div className="space-y-4">
							<Skeleton className="h-6 w-48" />
							<Skeleton className="h-32 w-full" />
							<Skeleton className="h-6 w-48" />
							<Skeleton className="h-32 w-full" />
							<Skeleton className="h-6 w-48" />
							<Skeleton className="h-32 w-full" />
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
				<div className="mb-8">
					<h1 className="text-3xl font-bold mb-2">Refleksioon</h1>
					<p className="text-muted-foreground">
						Mõtle oma kogemusele ja vasta järgmistele küsimustele
					</p>
				</div>

				<form onSubmit={handleSubmit}>
					<FieldGroup>
						<Reflection reflection={reflection} setReflection={setReflection} />

						<Field orientation="horizontal">
							<Dialog>
								<DialogTrigger asChild>
									<Button type="submit" disabled={saving}>
										{saving ? "Saadame..." : "Saada kinnitamiseks"}
									</Button>
								</DialogTrigger>
								<DialogContent className="sm:max-w-xl">
									<DialogHeader>
										<DialogTitle>Sisesta kinnitaja e-posti aadress</DialogTitle>
										<DialogDescription>
											NB! Kinnitamiseks peab kinnitaja digiallkirjaga kinnitama
											vastavas vormis.
										</DialogDescription>
									</DialogHeader>
									<div className="grid gap-4">
										<div className="grid gap-3">
											<Input
												id="name-1"
												name="email"
												type="email"
												placeholder="business@gmail.com"
											/>
										</div>
									</div>
									<DialogFooter>
										<DialogClose asChild>
											<Button variant="outline">Cancel</Button>
										</DialogClose>
										<Link href={`/portfolio/${session?.userId}`}>
											<Button type="submit">Saada</Button>
										</Link>
									</DialogFooter>
								</DialogContent>
							</Dialog>
						</Field>
					</FieldGroup>
				</form>
			</div>
		</main>
	);
}
