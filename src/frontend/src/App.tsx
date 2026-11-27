import { Contact } from "@/components/Contact";
import { Convergence } from "@/components/Convergence";
import { Defense } from "@/components/Defense";
import { Layout } from "@/components/Layout";
import { PrivacyThesis } from "@/components/PrivacyThesis";
import { TrustlessStack } from "@/components/TrustlessStack";

export default function App() {
  return (
    <Layout>
      <PrivacyThesis />
      <Convergence />
      <Defense />
      <TrustlessStack />
      <Contact />
    </Layout>
  );
}
