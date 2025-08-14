import { useGetVideosQuery } from "../../app/features/api/apiSlice";
import Error from "../ui/Error";
import VideoLoader from "../ui/loaders/VideoLoader";
import Video from "./Video";

export default function Videos() {
  const { data: videos, isLoading, isError } = useGetVideosQuery();
  let content = null;

  if (isLoading) {
    content = <VideoLoader />;
  } else if (isError) {
    content = <Error message="There was an error" />;
  } else if (!videos || videos.length === 0) {
    content = <Error message="No videos found" />;
  } else {
    content = videos.map((video) => <Video key={video.id} video={video} />);
  }

  return <>{content}</>;
}
