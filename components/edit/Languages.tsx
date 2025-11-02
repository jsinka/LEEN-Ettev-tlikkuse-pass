import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

interface SkillsData {
	skills: string;
	languages: string;
}

interface LanguagesProps {
	skillsData: SkillsData;
	setSkillsData: (data: SkillsData) => void;
}

export function Languages({ skillsData, setSkillsData }: LanguagesProps) {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Keeled</FieldLabel>
					<Textarea
						placeholder="Näiteks: Eesti keel (emakeel), Inglise keel (kõrgtase), Vene keel (kesktase)..."
						className="resize-none min-h-[120px]"
						value={skillsData.languages}
						onChange={(e) =>
							setSkillsData({ ...skillsData, languages: e.target.value })
						}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
