import Link from "next/link";
import { paths } from "@/path";

export default function Home() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "var(--dark)",
      color: "var(--text)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      fontFamily: "var(--font-outfit), sans-serif",
    }}>
      <h1 style={{ fontSize: 28, marginBottom: 8, color: "var(--light)" }}>Smart Sales</h1>
      <p style={{ color: "var(--text-dark)", marginBottom: 32 }}>Reference: Cosmonyx (COSMONYX-FE-001). Two panels:</p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
        <Link
          href={paths.admin.base}
          style={{
            padding: "14px 28px",
            background: "var(--primary)",
            color: "white",
            borderRadius: 12,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Admin Panel
        </Link>
        <Link
          href={paths.salesman.base}
          style={{
            padding: "14px 28px",
            background: "var(--secondary)",
            color: "white",
            borderRadius: 12,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Salesman Panel
        </Link>
      </div>
    </div>
  );
}
