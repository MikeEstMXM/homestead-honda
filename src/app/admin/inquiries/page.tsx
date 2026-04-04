import { listInquiries } from "@/lib/inquiries";
import InquiryList from "@/components/admin/InquiryList";

export const dynamic = "force-dynamic";

export default function AdminInquiriesPage() {
  const inquiries = listInquiries();

  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white uppercase tracking-wider mb-6">
        Customer Inquiries
      </h2>

      {inquiries.length === 0 ? (
        <div className="text-center py-16 bg-hh-gray rounded-lg border border-hh-gray-light">
          <p className="text-hh-gray-text">No inquiries yet.</p>
        </div>
      ) : (
        <InquiryList inquiries={inquiries} />
      )}
    </div>
  );
}
