import { Education } from "@/components/edit/Education";
import { WorkExperience } from "@/components/edit/WorkExperience";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSeparator } from "@/components/ui/field";
import Link from "next/link";

export default function ExperiencePage() {
	return (
		<main>
			<div className="w-full max-w-2xl mx-auto py-20 px-4">
				<form>
					<FieldGroup>
						<WorkExperience />
						<FieldSeparator />
						<Education />

						<Field orientation="horizontal">
							<Button type="submit">Salvesta</Button>
							<Link href="/">
								<Button variant="outline">Tühista</Button>
							</Link>
						</Field>
					</FieldGroup>
				</form>
			</div>
		</main>
	);
}
