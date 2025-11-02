import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function PersonalInfo() {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Täisnimi</FieldLabel>
					<Input placeholder="Ees- ja perekonnanimi" required />
				</Field>
				<Field>
					<FieldLabel>E-mail</FieldLabel>
					<Input type="email" placeholder="nimi@email.com" required />
				</Field>
				<Field>
					<FieldLabel>Telefon</FieldLabel>
					<Input type="tel" placeholder="+372 5xxx xxxx" required />
				</Field>
				<Field>
					<FieldLabel>Aadress</FieldLabel>
					<Input placeholder="Tänavannimi, linn" required />
				</Field>
				<Field>
					<FieldLabel>Sünniaasta</FieldLabel>
					<Input type="number" placeholder="1990" required />
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
