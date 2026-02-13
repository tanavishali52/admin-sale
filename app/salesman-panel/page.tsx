import { redirect } from "next/navigation";
import { paths } from "@/path";

export default function SalesmanPanelIndex() {
  redirect(paths.salesman.dashboard);
}
