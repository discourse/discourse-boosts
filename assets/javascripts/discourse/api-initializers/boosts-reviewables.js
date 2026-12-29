import { apiInitializer } from "discourse/lib/api";

export default apiInitializer((api) => {
  api.registerReviewableComponent(
    "ReviewableBoost",
    async () => (await import("../components/reviewable/boost.gjs")).default
  );
});
