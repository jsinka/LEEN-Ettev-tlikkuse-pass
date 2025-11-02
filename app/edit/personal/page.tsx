import { About } from "@/components/edit/About";
import { PersonalInfo } from "@/components/edit/PersonalInfo";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup } from "@/components/ui/field";
import Link from "next/link";

export default function PersonalPage() {
	return (
		<main>
			<div className="w-full max-w-2xl mx-auto py-20 px-4">
				<form>
					<FieldGroup>
						<PersonalInfo />
						<About />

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
