"use client";

import { Button } from "@/components/ui/button";
import { Briefcase, GraduationCap } from "lucide-react";
import { useState, createContext, useContext, ReactNode } from "react";

interface WorkExperience {
	id: string;
	company: string;
	position: string;
	startDate: string;
	endDate: string | null;
	description: string;
}

interface Education {
	id: string;
	institution: string;
	degree: string;
	startDate: string;
	endDate: string | null;
	description: string | null;
}

interface ToggleContextType {
	isVisible: boolean;
	setIsVisible: (visible: boolean) => void;
}

const ToggleContext = createContext<ToggleContextType | undefined>(undefined);

export function WorkEducationToggleProvider({
	children,
}: {
	children: ReactNode;
}) {
	const [isVisible, setIsVisible] = useState(false);

	return (
		<ToggleContext.Provider value={{ isVisible, setIsVisible }}>
			{children}
		</ToggleContext.Provider>
	);
}

export function WorkEducationToggleButton() {
	const context = useContext(ToggleContext);
	if (!context) {
		throw new Error("Button must be used within Provider");
	}

	const { isVisible, setIsVisible } = context;

	return (
		<Button size="sm" onClick={() => setIsVisible(!isVisible)}>
			{isVisible ? "Peida andmed" : "Vaata rohkem andmeid"}
		</Button>
	);
}

export function WorkEducationToggleContent({
	userWork,
	userEducation,
}: {
	userWork: WorkExperience[];
	userEducation: Education[];
}) {
	const context = useContext(ToggleContext);
	if (!context) {
		throw new Error("Content must be used within Provider");
	}

	const { isVisible } = context;

	if (!isVisible) return null;

	return (
		<div className="space-y-16 mb-16">
			{userWork && userWork.length > 0 && (
				<section>
					<h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-8 font-medium flex items-center gap-2">
						<Briefcase className="w-4 h-4" />
						Work Experience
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
				<section>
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
		</div>
	);
}
