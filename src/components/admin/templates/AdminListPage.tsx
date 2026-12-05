
import type { ReactNode } from "react";
import { default as AdminPage } from "./AdminPage";
import { default as AdminPageHeading } from "../molecules/AdminPageHeading";

type AdminListPageProps = {
  eyebrow: string;
  title: string;
  description?: string;
  section?: string;
  action?: ReactNode;
  overview?: ReactNode;
  filters?: ReactNode;
  children: ReactNode;
};

export default function AdminListPage({
  eyebrow,
  title,
  description,
  section,
  action,
  overview,
  filters,
  children,
}: AdminListPageProps) {
  return (
    <AdminPage>
      <AdminPageHeading
        eyebrow={eyebrow}
        title={title}
        description={description}
        section={section}
        action={action}
      />

      {overview}
      {filters}
      {children}
    </AdminPage>
  );
}
