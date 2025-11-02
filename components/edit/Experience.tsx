"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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

interface ExperienceProps {
	experience: ExperienceData;
	setExperience: (experience: ExperienceData) => void;
}

export function Experience({ experience, setExperience }: ExperienceProps) {
	const updateExperience = (field: keyof ExperienceData, value: string) => {
		setExperience({ ...experience, [field]: value });
	};

	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Tegevuse nimi</FieldLabel>
					<Input
						placeholder="Tegevuse nimi"
						value={experience.activityName}
						onChange={(e) => updateExperience("activityName", e.target.value)}
					/>
				</Field>
				<div className="grid grid-cols-3 gap-4">
					<Field>
						<FieldLabel>Kuupäev</FieldLabel>
						<Input
							type="date"
							placeholder="YYYY-MM-DD"
							value={experience.date}
							onChange={(e) => updateExperience("date", e.target.value)}
						/>
					</Field>
					<Field>
						<FieldLabel>Kestus</FieldLabel>
						<Input
							placeholder="nt. 3 kuud, 1 aasta"
							value={experience.duration}
							onChange={(e) => updateExperience("duration", e.target.value)}
						/>
					</Field>
					<Field>
						<FieldLabel>Asukoht</FieldLabel>
						<Input
							placeholder="Kus see toimus"
							value={experience.location}
							onChange={(e) => updateExperience("location", e.target.value)}
						/>
					</Field>
				</div>
				<Field>
					<FieldLabel>Kirjeldus</FieldLabel>
					<Textarea
						placeholder="Tegevuse ülevaade"
						className="resize-none min-h-[100px]"
						value={experience.description}
						onChange={(e) => updateExperience("description", e.target.value)}
					/>
				</Field>
				<div className="grid grid-cols-2 gap-4">
					<Field>
						<FieldLabel>Võimaluse pakkuja nimi</FieldLabel>
						<Input
							placeholder="Ettevõtte/organisatsiooni nimi"
							value={experience.giverName}
							onChange={(e) => updateExperience("giverName", e.target.value)}
						/>
					</Field>
					<Field>
						<FieldLabel>Võimaluse pakkuja ametikoht</FieldLabel>
						<Input
							placeholder="Juhendaja, Mentor"
							value={experience.giverPosition}
							onChange={(e) =>
								updateExperience("giverPosition", e.target.value)
							}
						/>
					</Field>
				</div>
			</FieldGroup>
		</FieldSet>
	);
}
