import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function notFound() {
	return (
		<main>
			<section className="flex flex-col gap-6 items-center justify-center h-screen">
				<h1 className="text-4xl font-bold">404 - Lehte ei leitud</h1>
				<Link href="/">
					<Button>Tagasi avalehele</Button>
				</Link>
			</section>
		</main>
	);
}
