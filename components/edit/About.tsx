import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

interface ProfileData {
	fullName: string;
	email: string;
	phone: string;
	address: string;
	birthYear: string;
	about: string;
}

interface AboutProps {
	profile: ProfileData;
	setProfile: (profile: ProfileData) => void;
}

export function About({ profile, setProfile }: AboutProps) {
	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>Kirjeldus</FieldLabel>
					<Textarea
						placeholder="Kirjuta lühike tutvustus enda kohta..."
						className="resize-none min-h-[120px]"
						required
						value={profile.about}
						onChange={(e) => setProfile({ ...profile, about: e.target.value })}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
