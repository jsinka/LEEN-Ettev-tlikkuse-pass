"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export interface EducationData {
	id?: string;
	institution: string;
	degree: string;
	startDate: string;
	endDate: string;
	description: string;
}

interface EducationProps {
	educations: EducationData[];
	setEducations: (educations: EducationData[]) => void;
	onDelete?: (id: string) => Promise<void>;
}

export function Education({
	educations,
	setEducations,
	onDelete,
}: EducationProps) {
	const addEducation = () => {
		setEducations([
			...educations,
			{
				institution: "",
				degree: "",
				startDate: "",
				endDate: "",
				description: "",
			},
		]);
	};

	const removeEducation = async (index: number) => {
		const education = educations[index];

		if (education.id && onDelete) {
			await onDelete(education.id);
		}

		setEducations(educations.filter((_, i) => i !== index));
	};

	const updateEducation = (
		index: number,
		field: keyof EducationData,
		value: string
	) => {
		const updated = [...educations];
		updated[index] = { ...updated[index], [field]: value };
		setEducations(updated);
	};

	return (
		<FieldSet>
			{educations.map((edu, index) => (
				<div key={index} className="space-y-6 p-4 border rounded-lg mb-4">
					<div className="flex justify-between items-center">
						<div className="text-sm font-medium">Haridus #{index + 1}</div>
						{index > 0 && (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => removeEducation(index)}
								className="text-red-600 hover:text-red-700"
							>
								Kustuta
							</Button>
						)}
					</div>
					<FieldGroup>
						<Field>
							<FieldLabel>Õppeasutus</FieldLabel>
							<Input
								placeholder="Kooli nimi"
								value={edu.institution}
								onChange={(e) =>
									updateEducation(index, "institution", e.target.value)
								}
							/>
						</Field>
						<Field>
							<FieldLabel>Eriala</FieldLabel>
							<Input
								placeholder="Bakalaureusekraad arvutiteaduses"
								value={edu.degree}
								onChange={(e) =>
									updateEducation(index, "degree", e.target.value)
								}
							/>
						</Field>
						<div className="grid grid-cols-2 gap-4">
							<Field>
								<FieldLabel>Alguskuupäev</FieldLabel>
								<Input
									type="month"
									placeholder="YYYY-MM"
									value={edu.startDate}
									onChange={(e) =>
										updateEducation(index, "startDate", e.target.value)
									}
								/>
							</Field>
							<Field>
								<FieldLabel>Lõppkuupäev</FieldLabel>
								<Input
									type="month"
									placeholder="YYYY-MM või praegu"
									value={edu.endDate}
									onChange={(e) =>
										updateEducation(index, "endDate", e.target.value)
									}
								/>
							</Field>
						</div>
						<Field>
							<FieldLabel>Kirjeldus</FieldLabel>
							<Textarea
								placeholder="Kirjelda oma õpinguid, saavutusi..."
								className="resize-none min-h-[100px]"
								value={edu.description}
								onChange={(e) =>
									updateEducation(index, "description", e.target.value)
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
				onClick={addEducation}
			>
				+ Lisa veel haridus
			</Button>
		</FieldSet>
	);
}
