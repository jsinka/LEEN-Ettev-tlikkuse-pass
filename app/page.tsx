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
				<Link
					href="/"
					className="hover:translate-x-2 hover:rotate-6 transition-all duration-200"
				>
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
				<section className="flex flex-col gap-6 items-center justify-center mt-44">
					<span className="uppercase font-medium -mb-4 text-sm lg:text-lg">
						Ettevõtlikkuse pass
					</span>
					<h1 className="text-4xl lg:text-8xl font-bold text-center">
						Tee nähtamatud <br /> oskused nähtavaks
					</h1>
					<div className="flex flex-col md:flex-row items-center gap-4 mt-8">
						<Link
							href="/edit/personal"
							className="hover:-translate-y-4 hover:rotate-3 transition-all duration-200"
						>
							<Button variant="outline">Isikuandmed</Button>
						</Link>

						<Link
							href="/edit/work"
							className="hover:-translate-y-4 hover:rotate-2 transition-all duration-200"
						>
							<Button variant="outline">Töökogemus & Haridus</Button>
						</Link>

						<Link
							href="/edit/skills"
							className="hover:-translate-y-4 hover:-rotate-2 transition-all duration-200"
						>
							<Button variant="outline">Oskused & Keeled</Button>
						</Link>

						<Link
							href="/edit/social"
							className="hover:-translate-y-4 hover:-rotate-3 transition-all duration-200"
						>
							<Button variant="outline">Sotsiaalmeedia</Button>
						</Link>
					</div>

					<Link
						href="/edit/experience"
						className="hover:-translate-y-1 transition-all duration-200"
					>
						<Button variant="outline">Lisa kogemus</Button>
					</Link>

					<Link
						href={`/portfolio/${session?.userId}`}
						className="hover:translate-y-1 transition-all duration-200"
					>
						<Button>Vaata Portfoliot</Button>
					</Link>
				</section>
			) : null}
		</main>
	);
}
