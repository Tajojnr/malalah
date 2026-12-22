import DemoForm from "@/components/DemoForm";
import Shell from "@/components/Shell";

export default function Page() {
  return (
    <Shell title="Request a quote" image="battery" intro="Describe what you need to power and where.">
      <DemoForm button="Request quote" fields={[["Name","text"],["Phone","tel"],["Location","text"],["Property type","text"],["Appliances to power","textarea"]]} />
    </Shell>
  );
}