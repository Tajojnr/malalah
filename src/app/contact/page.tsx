import DemoForm from "@/components/DemoForm";
import Shell from "@/components/Shell";

export default function Page() {
  return (
    <Shell title="Contact us" image="lifestyle" intro="Tell us how we can help. Phone, email and address will be added here.">
      <DemoForm button="Send message" fields={[["Name","text"],["Phone","tel"],["Email","email"],["Message","textarea"]]} />
    </Shell>
  );
}