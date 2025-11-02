"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";

export default function Home() {
	const { data, isPending } = useSession();
	const session = data?.session;

	return (
		<main>
			<header className="flex items-center justify-between max-w-7xl mx-auto mt-4">
				<Link href="/">
					<span className="font-semibold text-xl">LEEN</span>
				</Link>

				<nav className="flex items-center gap-2">
					{session ? (
						<Button
							variant="outline"
							onClick={() => signOut()}
							disabled={isPending}
						>
							Logi välja
						</Button>
					) : (
						<Link href="/login">
							<Button variant="outline" disabled={isPending}>
								Logi sisse
							</Button>
						</Link>
					)}

					<ModeToggle />
				</nav>
			</header>

			{session ? (
				<section className="flex flex-col gap-6 items-center justify-center mt-96">
					<div className="flex flex-col md:flex-row items-center gap-4">
						<Link href="/edit/personal">
							<Button variant="outline">Isikuandmed</Button>
						</Link>

						<Link href="/edit/work">
							<Button variant="outline">Töökogemus & Haridus</Button>
						</Link>

						<Link href="/edit/skills">
							<Button variant="outline">Oskused & Keeled</Button>
						</Link>

						<Link href="/edit/social">
							<Button variant="outline">Sotsiaalmeedia</Button>
						</Link>
					</div>

					<Link href="/edit/experience">
						<Button variant="ghost">Lisa kogemus</Button>
					</Link>

					<Link href={`/portfolio/${session?.userId}`}>
						<Button>Vaata Portfoliot</Button>
					</Link>
				</section>
			) : null}
		</main>
	);
}
