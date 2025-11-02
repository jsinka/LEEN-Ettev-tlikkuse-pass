import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Button } from "@/components/ui/button";
import {
	WorkEducationToggleProvider,
	WorkEducationToggleButton,
	WorkEducationToggleContent,
} from "@/components/portfolio/WorkEducationToggle";
import { PassDialog } from "@/components/portfolio/PassDialog";
import { db } from "@/db/drizzle";
import {
	profile,
	socialLinks,
	skills,
	workExperience,
	education,
	experience,
} from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import {
	Linkedin,
	Instagram,
	Github,
	Twitter,
	Music2,
	Mail,
	Phone,
	MapPin,
	Code,
	Languages,
	Star,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PortfolioPage({
	params,
}: {
	params: Promise<{ userId: string }>;
}) {
	const { userId } = await params;

	const [
		userProfile,
		userSocials,
		userSkills,
		userWork,
		userEducation,
		userExperiences,
	] = await Promise.all([
		db.query.profile.findFirst({
			where: eq(profile.userId, userId),
		}),
		db.query.socialLinks.findFirst({
			where: eq(socialLinks.userId, userId),
		}),
		db.query.skills.findFirst({
			where: eq(skills.userId, userId),
		}),
		db.query.workExperience.findMany({
			where: eq(workExperience.userId, userId),
			orderBy: [asc(workExperience.order)],
		}),
		db.query.education.findMany({
			where: eq(education.userId, userId),
			orderBy: [asc(education.order)],
		}),
		db.query.experience.findMany({
			where: eq(experience.userId, userId),
			orderBy: [asc(experience.order)],
		}),
	]);

	if (!userProfile) {
		notFound();
	}

	const socialIcons = {
		linkedin: {
			icon: Linkedin,
			label: "LinkedIn",
			url: "https://linkedin.com/in/",
		},
		github: { icon: Github, label: "GitHub", url: "https://github.com/" },
		instagram: {
			icon: Instagram,
			label: "Instagram",
			url: "https://instagram.com/",
		},
		x: { icon: Twitter, label: "X", url: "https://x.com/" },
		tiktok: { icon: Music2, label: "TikTok", url: "https://tiktok.com/@" },
	};

	return (
		<WorkEducationToggleProvider>
			<main className="min-h-screen">
				<div className="max-w-[900px] mx-auto px-8 py-20">
					<header className="mb-16">
						<h1 className="text-5xl font-light tracking-tight mb-6">
							{userProfile.fullName}
						</h1>
						<p className="text-lg leading-relaxed text-muted-foreground mb-8">
							{userProfile.about}
						</p>

						<div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-6">
							<Link
								href={`mailto:${userProfile.email}`}
								className="flex items-center gap-2 hover:text-foreground transition-colors group"
							>
								<Mail className="w-4 h-4" />
								<span className="underline">{userProfile.email}</span>
							</Link>
							<span className="flex items-center gap-2">
								<Phone className="w-4 h-4" />
								{userProfile.phone}
							</span>
							<span className="flex items-center gap-2">
								<MapPin className="w-4 h-4" />
								{userProfile.address}
							</span>

							<WorkEducationToggleButton />
						</div>

						<div className="flex items-center gap-6 mb-6">
							{userSocials && (
								<div className="flex gap-4 items-center">
									{Object.entries(userSocials).map(([key, value]) => {
										if (
											!value ||
											key === "id" ||
											key === "userId" ||
											key === "createdAt" ||
											key === "updatedAt"
										)
											return null;
										const social = socialIcons[key as keyof typeof socialIcons];
										if (!social) return null;
										const Icon = social.icon;
										// Build full URL: if value already starts with http, use it as-is, otherwise prepend platform URL
										const fullUrl = String(value).startsWith("http")
											? String(value)
											: social.url + String(value);
										return (
											<Link
												key={key}
												href={fullUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="text-neutral-600 hover:text-neutral-900 transition-colors"
												aria-label={social.label}
											>
												<Icon className="w-5 h-5" />
											</Link>
										);
									})}
								</div>
							)}
						</div>
					</header>

					<WorkEducationToggleContent
						userWork={userWork}
						userEducation={userEducation}
					/>

					{userExperiences && userExperiences.length > 0 && (
						<section className="mb-16">
							<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-medium flex items-center gap-2">
								<Star className="w-4 h-4" />
								Experiences
							</h2>
							<div className="space-y-4">
								{userExperiences.map((exp, index) => (
									<Card key={exp.id} className="border">
										<CardHeader>
											<CardTitle>
												{index + 1}. {exp.activityName}
											</CardTitle>
										</CardHeader>

										<CardContent className="flex items-center justify-end gap-4">
											<p className="text-sm font-semibold text-red-500">
												kinnitamata
											</p>
											<Dialog>
												<DialogTrigger asChild>
													<Button type="button" variant="outline">
														Vaata rohkem
													</Button>
												</DialogTrigger>
												<DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
													<DialogTitle>Kogemuse andmed</DialogTitle>
													<div className="space-y-6">
														<div className="space-y-3">
															<div className="flex flex-col gap-1">
																<p className="text-sm font-medium font-semibold">
																	1. Tegevuse/kogemuse nimi
																</p>
																<p className="text-sm text-muted-foreground">
																	{exp.activityName}
																</p>
															</div>

															<div className="flex flex-col gap-1">
																<p className="text-sm font-medium font-semibold">
																	2. Aeg ja maht (kulunud aeg)
																</p>
																<p className="text-sm text-muted-foreground">
																	{exp.date} {exp.duration}
																</p>
															</div>

															<div className="flex flex-col gap-1">
																<p className="text-sm font-medium font-semibold">
																	3. Koht
																</p>
																<p className="text-sm text-muted-foreground">
																	{exp.location}
																</p>
															</div>

															<div className="flex flex-col gap-1">
																<p className="text-sm font-medium font-semibold">
																	4. Kirjeldus
																</p>
																<p className="text-sm text-muted-foreground">
																	{exp.description}
																</p>
															</div>

															<div className="flex flex-col gap-1">
																<p className="text-sm font-medium font-semibold">
																	5. Kinnitaja (nimi ja amet/positsioon)
																</p>
																<p className="text-sm text-muted-foreground">
																	{exp.giverName} - {exp.giverPosition}
																</p>
															</div>
														</div>

														<div className="space-y-4 border-t pt-4">
															<h3 className="font-semibold text-lg">
																Kogemuse reflektsioon
															</h3>

															<div className="space-y-3">
																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		1. Mida sa tegid?
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.whatYouDid || "Ei ole täidetud"}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		2. Mis läks hästi ja mis oli keeruline?
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.whatWentWell || "Ei ole täidetud"}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		3. Mida sa sellest õppisid?
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.whatYouLearned || "Ei ole täidetud"}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		4. Kuidas saad seda õpitut tulevikus
																		kasutada?
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.howToUseInFuture || "Ei ole täidetud"}
																	</p>
																</div>
															</div>
														</div>

														<div className="space-y-4 border-t pt-4">
															<h3 className="font-semibold text-lg">
																Kinnitaja
															</h3>

															<div className="space-y-3">
																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		Nimi, kontakt
																	</p>
																	<p className="text-sm text-muted-foreground">
																		Keegi keegi@keegi.com
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		Kinnitaja tagasiside
																	</p>
																	<p className="text-sm text-muted-foreground">
																		Lorem ipsum dolor sit amet consectetur
																		adipisicing elit. Vero, saepe?
																	</p>
																</div>
															</div>
														</div>
													</div>

													<DialogFooter className="pt-4">
														<DialogClose asChild>
															<Button variant="outline">Tagasi</Button>
														</DialogClose>
													</DialogFooter>
												</DialogContent>
											</Dialog>
										</CardContent>
									</Card>
								))}
							</div>
						</section>
					)}

					{(userSkills?.skills || userSkills?.languages) && (
						<section className="flex items-center justify-between">
							{userSkills?.skills && (
								<div className="max-w-xs w-full">
									<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium flex items-center gap-2">
										<Code className="w-4 h-4" />
										Skills
									</h2>
									<p className="text-muted-foreground leading-relaxed">
										{userSkills.skills}
									</p>
								</div>
							)}
							{userSkills?.languages && (
								<div className="max-w-xs w-full">
									<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-medium flex items-center gap-2">
										<Languages className="w-4 h-4" />
										Languages
									</h2>
									<p className="text-muted-foreground leading-relaxed">
										{userSkills.languages}
									</p>
								</div>
							)}
						</section>
					)}

					<div className="flex gap-2 items-center mt-12">
						<PassDialog userExperiences={userExperiences} />
						<Link href="/">
							<Button variant="ghost">Mine tagasi</Button>
						</Link>
					</div>
				</div>
			</main>
		</WorkEducationToggleProvider>
	);
}
