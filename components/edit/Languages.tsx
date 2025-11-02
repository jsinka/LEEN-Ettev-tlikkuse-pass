import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function Languages() {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Keeled</FieldLabel>
					<Textarea
						placeholder="Näiteks: Eesti keel (emakeel), Inglise keel (kõrgtase), Vene keel (kesktase)..."
						className="resize-none min-h-[120px]"
						required
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
