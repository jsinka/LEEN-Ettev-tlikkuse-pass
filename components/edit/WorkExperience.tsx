"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export interface WorkExperienceData {
	id?: string;
	company: string;
	position: string;
	startDate: string;
	endDate: string;
	description: string;
}

interface WorkExperienceProps {
	workExperiences: WorkExperienceData[];
	setWorkExperiences: (experiences: WorkExperienceData[]) => void;
	onDelete?: (id: string) => Promise<void>;
}

export function WorkExperience({
	workExperiences,
	setWorkExperiences,
	onDelete,
}: WorkExperienceProps) {
	const addWorkExperience = () => {
		setWorkExperiences([
			...workExperiences,
			{
				company: "",
				position: "",
				startDate: "",
				endDate: "",
				description: "",
			},
		]);
	};

	const removeWorkExperience = async (index: number) => {
		const experience = workExperiences[index];

		if (experience.id && onDelete) {
			await onDelete(experience.id);
		}

		setWorkExperiences(workExperiences.filter((_, i) => i !== index));
	};

	const updateWorkExperience = (
		index: number,
		field: keyof WorkExperienceData,
		value: string
	) => {
		const updated = [...workExperiences];
		updated[index] = { ...updated[index], [field]: value };
		setWorkExperiences(updated);
	};

	return (
		<FieldSet>
			{workExperiences.map((exp, index) => (
				<div key={index} className="space-y-6 p-4 border rounded-lg mb-4">
					<div className="flex justify-between items-center">
						<div className="text-sm font-medium">Töökoht #{index + 1}</div>
						{index > 0 && (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => removeWorkExperience(index)}
								className="text-red-600 hover:text-red-700"
							>
								Kustuta
							</Button>
						)}
					</div>
					<FieldGroup>
						<Field>
							<FieldLabel>Ettevõte</FieldLabel>
							<Input
								placeholder="Ettevõtte nimi"
								value={exp.company}
								onChange={(e) =>
									updateWorkExperience(index, "company", e.target.value)
								}
							/>
						</Field>
						<Field>
							<FieldLabel>Ametinimetus</FieldLabel>
							<Input
								placeholder="Tarkvaraarendaja"
								value={exp.position}
								onChange={(e) =>
									updateWorkExperience(index, "position", e.target.value)
								}
							/>
						</Field>
						<div className="grid grid-cols-2 gap-4">
							<Field>
								<FieldLabel>Alguskuupäev</FieldLabel>
								<Input
									type="month"
									placeholder="YYYY-MM"
									value={exp.startDate}
									onChange={(e) =>
										updateWorkExperience(index, "startDate", e.target.value)
									}
								/>
							</Field>
							<Field>
								<FieldLabel>Lõppkuupäev</FieldLabel>
								<Input
									type="month"
									placeholder="YYYY-MM või praegu"
									value={exp.endDate}
									onChange={(e) =>
										updateWorkExperience(index, "endDate", e.target.value)
									}
								/>
							</Field>
						</div>
						<Field>
							<FieldLabel>Kirjeldus</FieldLabel>
							<Textarea
								placeholder="Kirjelda oma ülesandeid ja saavutusi..."
								className="resize-none min-h-[100px]"
								value={exp.description}
								onChange={(e) =>
									updateWorkExperience(index, "description", e.target.value)
								}
							/>
						</Field>
					</FieldGroup>
				</div>
			))}

			<Button
				variant="outline"
				type="button"
				className="w-full"
				onClick={addWorkExperience}
			>
				+ Lisa veel töökogemus
			</Button>
		</FieldSet>
	);
}
