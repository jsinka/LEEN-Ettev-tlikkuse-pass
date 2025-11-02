"use client";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export interface ReflectionData {
	whatYouDid: string;
	whatWentWell: string;
	whatYouLearned: string;
	howToUseInFuture: string;
}

interface ReflectionProps {
	reflection: ReflectionData;
	setReflection: (reflection: ReflectionData) => void;
}

export function Reflection({ reflection, setReflection }: ReflectionProps) {
	const updateReflection = (field: keyof ReflectionData, value: string) => {
		setReflection({ ...reflection, [field]: value });
	};

	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Mida sa tegid?</FieldLabel>
					<Textarea
						placeholder="Kirjelda, mida sa konkreetselt tegid selle kogemuse käigus..."
						className="resize-none min-h-[120px]"
						value={reflection.whatYouDid}
						onChange={(e) => updateReflection("whatYouDid", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Mis läks hästi ja mis oli raske?</FieldLabel>
					<Textarea
						placeholder="Kirjelda, mis õnnestus hästi ja millega oli keeruline..."
						className="resize-none min-h-[120px]"
						value={reflection.whatWentWell}
						onChange={(e) => updateReflection("whatWentWell", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Mida sa õppisid sellest kogemusest?</FieldLabel>
					<Textarea
						placeholder="Kirjelda, milliseid oskusi ja teadmisi sa omandusid..."
						className="resize-none min-h-[120px]"
						value={reflection.whatYouLearned}
						onChange={(e) => updateReflection("whatYouLearned", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Kuidas saad seda tulevikus kasutada?</FieldLabel>
					<Textarea
						placeholder="Kirjelda, kuidas saad neid oskusi tulevikus rakendada..."
						className="resize-none min-h-[120px]"
						value={reflection.howToUseInFuture}
						onChange={(e) =>
							updateReflection("howToUseInFuture", e.target.value)
						}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
