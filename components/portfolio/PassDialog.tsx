"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type Experience = {
	id: string;
	activityName: string;
	date: string;
	duration: string;
	location: string;
	description: string;
	giverName: string;
	giverPosition: string;
	whatYouDid: string | null;
	whatWentWell: string | null;
	whatYouLearned: string | null;
	howToUseInFuture: string | null;
	order: number;
	userId: string;
	createdAt: Date;
	updatedAt: Date | null;
};

export function PassDialog({
	userExperiences,
}: {
	userExperiences: Experience[];
}) {
	const [selectedExperiences, setSelectedExperiences] = useState<Set<string>>(
		new Set()
	);

	const toggleExperience = (expId: string) => {
		setSelectedExperiences((prev) => {
			const newSet = new Set(prev);
			if (newSet.has(expId)) {
				newSet.delete(expId);
			} else {
				newSet.add(expId);
			}
			return newSet;
		});
	};

	return (
		<Dialog>
			<DialogTrigger asChild>
				<Button>Loo pass jagamiseks</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-xl">
				<DialogHeader>
					<DialogTitle>Passi vaade</DialogTitle>
					<DialogDescription>
						Vali linnukesega kogemused, mida passil kuvada
					</DialogDescription>
				</DialogHeader>
				{userExperiences && userExperiences.length > 0 && (
					<section className="mb-4">
						<div className="space-y-4">
							{userExperiences.map((exp, index) => {
								const isSelected = selectedExperiences.has(exp.id);
								return (
									<div
										key={exp.id}
										onClick={() => toggleExperience(exp.id)}
										className={`cursor-pointer transition-opacity flex items-center gap-3 ${
											isSelected ? "opacity-40" : "opacity-100"
										}`}
									>
										<div
											className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors flex-shrink-0 ${
												isSelected
													? "border-primary bg-primary"
													: "border-muted-foreground"
											}`}
										>
											{isSelected && (
												<div className="w-2 h-2 rounded-full bg-white" />
											)}
										</div>
										<Card className="border flex-1">
											<CardHeader>
												<CardTitle>
													{index + 1}. {exp.activityName}
												</CardTitle>
											</CardHeader>

											<CardContent className="flex items-center justify-end gap-4">
												<p className="text-sm font-semibold text-red-500">
													kinnitamata
												</p>
												<Dialog>
													<DialogTrigger asChild>
														<Button
															type="button"
															variant="outline"
															onClick={(e) => e.stopPropagation()}
														>
															Vaata rohkem
														</Button>
													</DialogTrigger>
													<DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
														<DialogTitle>Kogemuse andmed</DialogTitle>
														<div className="space-y-6">
															<div className="space-y-3">
																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		1. Tegevuse/kogemuse nimi
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.activityName}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		2. Aeg ja maht (kulunud aeg)
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.date} {exp.duration}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		3. Koht
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.location}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		4. Kirjeldus
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.description}
																	</p>
																</div>

																<div className="flex flex-col gap-1">
																	<p className="text-sm font-medium font-semibold">
																		5. Kinnitaja (nimi ja amet/positsioon)
																	</p>
																	<p className="text-sm text-muted-foreground">
																		{exp.giverName} - {exp.giverPosition}
																	</p>
																</div>
															</div>

															<div className="space-y-4 border-t pt-4">
																<h3 className="font-semibold text-lg">
																	Kogemuse reflektsioon
																</h3>

																<div className="space-y-3">
																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			1. Mida sa tegid?
																		</p>
																		<p className="text-sm text-muted-foreground">
																			{exp.whatYouDid || "Ei ole täidetud"}
																		</p>
																	</div>

																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			2. Mis läks hästi ja mis oli keeruline?
																		</p>
																		<p className="text-sm text-muted-foreground">
																			{exp.whatWentWell || "Ei ole täidetud"}
																		</p>
																	</div>

																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			3. Mida sa sellest õppisid?
																		</p>
																		<p className="text-sm text-muted-foreground">
																			{exp.whatYouLearned || "Ei ole täidetud"}
																		</p>
																	</div>

																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			4. Kuidas saad seda õpitut tulevikus
																			kasutada?
																		</p>
																		<p className="text-sm text-muted-foreground">
																			{exp.howToUseInFuture ||
																				"Ei ole täidetud"}
																		</p>
																	</div>
																</div>
															</div>

															<div className="space-y-4 border-t pt-4">
																<h3 className="font-semibold text-lg">
																	Kinnitaja
																</h3>

																<div className="space-y-3">
																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			Nimi, kontakt
																		</p>
																		<p className="text-sm text-muted-foreground">
																			Keegi keegi@keegi.com
																		</p>
																	</div>

																	<div className="flex flex-col gap-1">
																		<p className="text-sm font-medium font-semibold">
																			Kinnitaja tagasiside
																		</p>
																		<p className="text-sm text-muted-foreground">
																			Lorem ipsum dolor sit amet consectetur
																			adipisicing elit. Vero, saepe?
																		</p>
																	</div>
																</div>
															</div>
														</div>

														<DialogFooter className="pt-4">
															<DialogClose asChild>
																<Button variant="outline">Tagasi</Button>
															</DialogClose>
														</DialogFooter>
													</DialogContent>
												</Dialog>
											</CardContent>
										</Card>
									</div>
								);
							})}
						</div>
					</section>
				)}
				<DialogFooter>
					<div className="flex items-center justify-between w-full">
						<div className="flex gap-2">
							<Button variant="outline">Jaga linki</Button>
							<Button variant="outline">Lae PDF alla</Button>
						</div>

						<DialogClose asChild>
							<Button variant="outline">Tagasi</Button>
						</DialogClose>
					</div>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
