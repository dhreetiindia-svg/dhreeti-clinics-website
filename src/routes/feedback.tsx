import { createFileRoute } from "@tanstack/react-router";
import StaffFeedbackForm from "@/components/StaffFeedbackForm";
import { SiteLayout } from "@/components/site/SiteLayout";

// Internal staff & doctor form: stays hidden from search engines and is not linked in the public menu.
// It now sits inside the same Header/Footer and card style as the rest of the site.
export const Route = createFileRoute("/feedback")({
  head: () => ({
    meta: [
      { title: "Staff & Doctor Feedback | Dhreeti Clinic" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: () => (
    <SiteLayout>
      <div className="bg-gradient-soft px-4 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card shadow-card">
          <StaffFeedbackForm />
        </div>
      </div>
    </SiteLayout>
  ),
});
