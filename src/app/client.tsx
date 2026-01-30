"use client";

import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";

const Client = () => {
	const trpc = useTRPC();
	const { data, isPending } = useSuspenseQuery(trpc.createAI.queryOptions({ text: "Abhay sharma" }))
	if (isPending) {
		return (
			<div className="">Loading...</div>
		)
	}
	return (
		<div>
			{JSON.stringify(data)}
		</div>
	)
}

export default Client
