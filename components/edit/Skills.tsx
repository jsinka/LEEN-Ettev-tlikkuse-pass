import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export function Skills() {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Oskused</FieldLabel>
					<Textarea
						placeholder="Näiteks: React, TypeScript, projektijuhtimine..."
						className="resize-none min-h-[120px]"
						required
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
