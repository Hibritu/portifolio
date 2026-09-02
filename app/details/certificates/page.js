import Certificates from "../../../components/Certificates";
import BackButton from "../../../components/BackButton";
import PageShell from "../../../components/PageShell";

export default function CertificatesPage() {
  return (
    <PageShell>
      <BackButton />
      <Certificates />
    </PageShell>
  );
}
