"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export function Education() {
	const [educations, setEducations] = useState([1]);

	const addEducation = () => {
		setEducations([...educations, educations.length + 1]);
	};

	const removeEducation = (numToRemove: number) => {
		setEducations(educations.filter((num) => num !== numToRemove));
	};

	return (
		<FieldSet>
			{educations.map((num, index) => (
				<div key={num} className="space-y-6 p-4 border rounded-lg mb-4">
					<div className="flex justify-between items-center">
						<div className="text-sm font-medium">Haridus #{index + 1}</div>
						{index > 0 && (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => removeEducation(num)}
								className="text-red-600 hover:text-red-700"
							>
								Kustuta
							</Button>
						)}
					</div>
					<FieldGroup>
						<Field>
							<FieldLabel>Õppeasutus</FieldLabel>
							<Input placeholder="Kooli nimi" required={index === 0} />
						</Field>
						<Field>
							<FieldLabel>Eriala</FieldLabel>
							<Input
								placeholder="Bakalaureusekraad arvutiteaduses"
								required={index === 0}
							/>
						</Field>
						<div className="grid grid-cols-2 gap-4">
							<Field>
								<FieldLabel>Alguskuupäev</FieldLabel>
								<Input
									type="month"
									placeholder="YYYY-MM"
									required={index === 0}
								/>
							</Field>
							<Field>
								<FieldLabel>Lõppkuupäev</FieldLabel>
								<Input type="month" placeholder="YYYY-MM või praegu" />
							</Field>
						</div>
						<Field>
							<FieldLabel>Kirjeldus</FieldLabel>
							<Textarea
								placeholder="Kirjelda oma õpinguid, saavutusi..."
								className="resize-none min-h-[100px]"
							/>
						</Field>
					</FieldGroup>
				</div>
			))}

			<Button
				variant="outline"
				type="button"
				className="w-full"
				onClick={addEducation}
			>
				+ Lisa veel haridus
			</Button>
		</FieldSet>
	);
}
