import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface ProfileData {
	fullName: string;
	email: string;
	phone: string;
	address: string;
	birthYear: string;
	about: string;
}

interface PersonalInfoProps {
	profile: ProfileData;
	setProfile: (profile: ProfileData) => void;
}

export function PersonalInfo({ profile, setProfile }: PersonalInfoProps) {
	const handleChange = (field: keyof ProfileData, value: string) => {
		setProfile({ ...profile, [field]: value });
	};

	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Täisnimi</FieldLabel>
					<Input
						placeholder="Ees- ja perekonnanimi"
						required
						value={profile.fullName}
						onChange={(e) => handleChange("fullName", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>E-mail</FieldLabel>
					<Input
						type="email"
						placeholder="nimi@email.com"
						required
						value={profile.email}
						onChange={(e) => handleChange("email", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Telefon</FieldLabel>
					<Input
						type="tel"
						placeholder="+372 5xxx xxxx"
						required
						value={profile.phone}
						onChange={(e) => handleChange("phone", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Aadress</FieldLabel>
					<Input
						placeholder="Tänavannimi, linn"
						required
						value={profile.address}
						onChange={(e) => handleChange("address", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Sünniaasta</FieldLabel>
					<Input
						type="number"
						placeholder="1990"
						required
						value={profile.birthYear}
						onChange={(e) => handleChange("birthYear", e.target.value)}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
