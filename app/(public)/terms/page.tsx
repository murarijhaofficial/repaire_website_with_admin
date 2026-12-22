import { LegalPage } from "../LegalPage";

export const metadata = { title: "Terms of Service" };

export default function Terms() {
  return <LegalPage section="terms" draft="Draft — review and approval required before launch." />;
}