import { db } from "@/db/drizzle";
import {
	profile,
	socialLinks,
	skills,
	workExperience,
	education,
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
	Briefcase,
	GraduationCap,
	Code,
	Languages,
} from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function PortfolioPage({
	params,
}: {
	params: Promise<{ userId: string }>;
}) {
	const { userId } = await params;

	const [userProfile, userSocials, userSkills, userWork, userEducation] =
		await Promise.all([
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
		]);

	if (!userProfile) {
		notFound();
	}

	const socialIcons = {
		linkedin: { icon: Linkedin, label: "LinkedIn" },
		github: { icon: Github, label: "GitHub" },
		instagram: { icon: Instagram, label: "Instagram" },
		x: { icon: Twitter, label: "X" },
		tiktok: { icon: Music2, label: "TikTok" },
	};

	return (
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
					</div>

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
								return (
									<Link
										key={key}
										href={String(value)}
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
				</header>

				{userWork && userWork.length > 0 && (
					<section className="mb-16">
						<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-medium flex items-center gap-2">
							<Briefcase className="w-4 h-4" />
							Experience
						</h2>
						<div className="space-y-10">
							{userWork.map((work) => (
								<article key={work.id} className="group">
									<div className="flex justify-between items-baseline gap-4 mb-2">
										<h3 className="text-xl font-medium">{work.position}</h3>
										<time className="text-sm text-muted-foreground whitespace-nowrap">
											{work.startDate} — {work.endDate || "Present"}
										</time>
									</div>
									<p className="text-sm text-muted-foreground mb-3 font-medium">
										{work.company}
									</p>
									<p className="text-muted-foreground leading-relaxed">
										{work.description}
									</p>
								</article>
							))}
						</div>
					</section>
				)}

				{userEducation && userEducation.length > 0 && (
					<section className="mb-16">
						<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-medium flex items-center gap-2">
							<GraduationCap className="w-4 h-4" />
							Education
						</h2>
						<div className="space-y-10">
							{userEducation.map((edu) => (
								<article key={edu.id} className="group">
									<div className="flex justify-between items-baseline gap-4 mb-2">
										<h3 className="text-xl font-medium">{edu.degree}</h3>
										<time className="text-sm text-muted-foreground whitespace-nowrap">
											{edu.startDate} — {edu.endDate || "Present"}
										</time>
									</div>
									<p className="text-sm text-muted-foreground mb-3 font-medium">
										{edu.institution}
									</p>
									{edu.description && (
										<p className="text-muted-foreground leading-relaxed">
											{edu.description}
										</p>
									)}
								</article>
							))}
						</div>
					</section>
				)}

				{(userSkills?.skills || userSkills?.languages) && (
					<section className="flex items-center justify-center">
						{userSkills?.skills && (
							<div>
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
							<div>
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
			</div>
		</main>
	);
}
