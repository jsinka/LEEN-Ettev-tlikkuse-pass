"use client"

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client"; // make sure these exist
import { useState } from "react";

export default function Home() {
	const { data, isPending } = useSession();
  	const session = data?.session;
    const [text, setText] = useState("");

	return (
		<main>
      <header className="flex items-center justify-between max-w-7xl mx-auto mt-4">
        <Link href="/">
          <span className="font-semibold text-xl">LEEN</span>
        </Link>

        <nav className="flex items-center gap-2">
          {session ? <Button onClick={() => signOut()} disabled={isPending}>
            Logi välja
          </Button> : 
		  <Link href="/login">
			<Button disabled={isPending}>
            Logi sisse
          	</Button>
		  </Link>}
		  
          <ModeToggle />
        </nav>
      </header>
      <section>
        <div>
            <nav className="flex items-center gap-2">
                <p>
                    Tööandja nimi
                </p>
            </nav>
            <nav>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Töö kirjeldus
                </p>
            </nav>
            <nav>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full h-32"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Ootused kandidaadile
                </p>
            </nav>
            <nav>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full h-32"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Kandidaadile pakutakse
                </p>
            </nav>
            <nav>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full h-32"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Lisainfo
                </p>
            </nav>
            <nav>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full h-32"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Pakutav palk
                </p>
            </nav>
            <nav>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full"
                />
            </nav>
            <nav className="flex items-center gap-2">
                <p>
                    Kontaktemail
                </p>
            </nav>
            <nav>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Sisesta tekst..."
                    className="border rounded px-3 py-2 w-full"
                />
            </nav>
            <nav>
                <Link href="/">
                    <Button disabled={isPending}>
                        Salvesta tööpakkumine
                    </Button>
                </Link>
            </nav>
        </div>
      </section>
      // Nupp et näha kandidaate - peaks olema näha enda tehtud töökuulutused, sealt näed kandidaate
    </main>
	);
}
