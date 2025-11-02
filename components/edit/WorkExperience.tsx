"use client";

import { Button } from "@/components/ui/button";
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";

export function WorkExperience() {
	const [workExperiences, setWorkExperiences] = useState([1]);

	const addWorkExperience = () => {
		setWorkExperiences([...workExperiences, workExperiences.length + 1]);
	};

	const removeWorkExperience = (numToRemove: number) => {
		setWorkExperiences(workExperiences.filter((num) => num !== numToRemove));
	};

	return (
		<FieldSet>
			{workExperiences.map((num, index) => (
				<div key={num} className="space-y-6 p-4 border rounded-lg mb-4">
					<div className="flex justify-between items-center">
						<div className="text-sm font-medium">Töökoht #{index + 1}</div>
						{index > 0 && (
							<Button
								variant="outline"
								size="sm"
								type="button"
								onClick={() => removeWorkExperience(num)}
								className="text-red-600 hover:text-red-700"
							>
								Kustuta
							</Button>
						)}
					</div>
					<FieldGroup>
						<Field>
							<FieldLabel>Ettevõte</FieldLabel>
							<Input placeholder="Ettevõtte nimi" required={index === 0} />
						</Field>
						<Field>
							<FieldLabel>Ametinimetus</FieldLabel>
							<Input placeholder="Tarkvaraarendaja" required={index === 0} />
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
								placeholder="Kirjelda oma ülesandeid ja saavutusi..."
								className="resize-none min-h-[100px]"
								required={index === 0}
							/>
						</Field>
					</FieldGroup>
				</div>
			))}

			<Button
				variant="outline"
				type="button"
				className="w-full"
				onClick={addWorkExperience}
			>
				+ Lisa veel töökogemus
			</Button>
		</FieldSet>
	);
}
