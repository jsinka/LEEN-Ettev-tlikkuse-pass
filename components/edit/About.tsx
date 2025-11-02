import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function About() {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Kirjeldus</FieldLabel>
					<Textarea
						placeholder="Kirjuta lühike tutvustus enda kohta..."
						className="resize-none min-h-[120px]"
						required
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
