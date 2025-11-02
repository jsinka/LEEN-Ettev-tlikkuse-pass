"use client"

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client"; // make sure these exist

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
                
                <Link href="/lisa_t66">
                    <Button disabled={isPending}>
                        Sisesta tööpakkumine
                    </Button>
                </Link>
                <Link href="/vaata_pakkumisi">
                    <Button disabled={isPending}>
                        Vaata sisestatud tööpakkumisi
                    </Button>
                </Link>
            </nav>
        </div>
      </section>
      // Nupp uute tööpakkumiste jaoks
      // Nupp et näha kandidaate - peaks olema näha enda tehtud töökuulutused, sealt näed kandidaate
    </main>
	);
}
