import { caller, getQueryClient, trpc } from "@/trpc/server"
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query"
import Client from "./client";


const Home = async () => {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.createAI.queryOptions({ text: "Abhay" }))
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Client />
    </HydrationBoundary>
  )
}

export default Home
