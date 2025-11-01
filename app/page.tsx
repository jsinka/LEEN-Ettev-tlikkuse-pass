import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
	return (
		<main>
			<header className="flex items-center justify-between max-w-7xl mx-auto mt-4">
				<Link href="/">
					<span className="font-semibold text-xl">LEEN</span>
				</Link>

				<nav className="flex items-center gap-2">
					<Link href="/login">
						<Button>Logi Sisse</Button>
					</Link>

					<ModeToggle />
				</nav>
			</header>
		</main>
	);
}
