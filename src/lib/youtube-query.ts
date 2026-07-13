import { queryOptions } from "@tanstack/react-query";
import { getChannelVideos } from "./youtube.functions";

export const channelVideosQuery = queryOptions({
  queryKey: ["channel-videos"],
  queryFn: () => getChannelVideos(),
  staleTime: 1000 * 60 * 10, // 10 min client cache
});
