import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface SocialData {
	linkedin: string;
	instagram: string;
	tiktok: string;
	github: string;
	x: string;
}

interface SocialMediaProps {
	social: SocialData;
	setSocial: (social: SocialData) => void;
}

export function SocialMedia({ social, setSocial }: SocialMediaProps) {
	const handleChange = (field: keyof SocialData, value: string) => {
		setSocial({ ...social, [field]: value });
	};

	return (
		<FieldSet>
			<FieldGroup>
				<Field>
					<FieldLabel>LinkedIn</FieldLabel>
					<Input
						placeholder="kasutajanimi"
						value={social.linkedin}
						onChange={(e) => handleChange("linkedin", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>Instagram</FieldLabel>
					<Input
						placeholder="kasutajanimi"
						value={social.instagram}
						onChange={(e) => handleChange("instagram", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>TikTok</FieldLabel>
					<Input
						placeholder="kasutajanimi"
						value={social.tiktok}
						onChange={(e) => handleChange("tiktok", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>GitHub</FieldLabel>
					<Input
						placeholder="kasutajanimi"
						value={social.github}
						onChange={(e) => handleChange("github", e.target.value)}
					/>
				</Field>
				<Field>
					<FieldLabel>X</FieldLabel>
					<Input
						placeholder="kasutajanimi"
						value={social.x}
						onChange={(e) => handleChange("x", e.target.value)}
					/>
				</Field>
			</FieldGroup>
		</FieldSet>
	);
}
