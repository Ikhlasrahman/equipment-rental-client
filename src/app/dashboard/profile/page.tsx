import type { Metadata } from "next";
import { DashboardPage } from "@/components/dashboard/DashboardPage";
import { ProfileForm } from "@/components/dashboard/ProfileForm";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "My Profile | RentNest" };

export default async function ProfilePage() {
  const user = await requireUser("/dashboard/profile");
  return (
    <DashboardPage title="My" accent="profile" description="Keep your contact details up to date for bookings.">
      <ProfileForm
        user={{ name: user.name, email: user.email, image: user.image, phone: user.phone, address: user.address, role: user.role }}
      />
    </DashboardPage>
  );
}
