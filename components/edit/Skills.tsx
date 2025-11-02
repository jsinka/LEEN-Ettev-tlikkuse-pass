import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

interface SkillsData {
	skills: string;
	languages: string;
}

interface SkillsProps {
	skillsData: SkillsData;
	setSkillsData: (data: SkillsData) => void;
}

export function Skills({ skillsData, setSkillsData }: SkillsProps) {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Oskused</FieldLabel>
					<Textarea
						placeholder="Näiteks: React, TypeScript, projektijuhtimine..."
						className="resize-none min-h-[120px]"
						value={skillsData.skills}
						onChange={(e) =>
							setSkillsData({ ...skillsData, skills: e.target.value })
						}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
