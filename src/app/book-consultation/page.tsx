import DemoForm from "@/components/DemoForm";
import Shell from "@/components/Shell";

export default function Page() {
  return (
    <Shell title="Book a consultation" image="engineering" intro="Choose a preferred day and time.">
      <DemoForm button="Request booking" fields={[["Name","text"],["Phone","tel"],["Preferred date","date"],["Preferred time","time"],["What would you like to discuss?","textarea"]]} />
    </Shell>
  );
}