import HomeLayout from "@/app/(home)/layout";
import {
  getNotFoundMetadata,
  NotFoundMessage,
} from "@/components/not-found-message";

export const generateMetadata = getNotFoundMetadata;

// For unknown URLs, which only get the root layout by default.
export default function NotFound() {
  return (
    <HomeLayout>
      <NotFoundMessage />
    </HomeLayout>
  );
}
