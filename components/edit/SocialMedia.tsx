import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function SocialMedia() {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>LinkedIn</FieldLabel>
					<Input placeholder="kasutajanimi" />
				</Field>
				<Field>
					<FieldLabel>Instagram</FieldLabel>
					<Input placeholder="kasutajanimi" />
				</Field>
				<Field>
					<FieldLabel>TikTok</FieldLabel>
					<Input placeholder="kasutajanimi" />
				</Field>
				<Field>
					<FieldLabel>GitHub</FieldLabel>
					<Input placeholder="kasutajanimi" />
				</Field>
				<Field>
					<FieldLabel>X</FieldLabel>
					<Input placeholder="kasutajanimi" />
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
