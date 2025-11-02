import { Languages } from "@/components/edit/Languages";
import { Skills } from "@/components/edit/Skills";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldSeparator } from "@/components/ui/field";
import Link from "next/link";

export default function SkillsPage() {
	return (
		<main>
			<div className="w-full max-w-2xl mx-auto py-20 px-4">
				<form>
					<FieldGroup>
						<Skills />
						<FieldSeparator />
						<Languages />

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
