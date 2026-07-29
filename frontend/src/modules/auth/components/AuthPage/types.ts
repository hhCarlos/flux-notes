import type { ReactNode } from "react";

export type AuthPageProps = {
  title: string;
  informationTitle: string;
  informationDescription: string;
  children: ReactNode;
  informationAction?: ReactNode;
}
