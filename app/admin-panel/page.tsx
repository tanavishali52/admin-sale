import { redirect } from "next/navigation";
import { paths } from "@/path";

export default function AdminPanelIndex() {
  redirect(paths.admin.dashboard);
}
