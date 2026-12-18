import { FloatingContact } from "@/components/FloatingContact";
import { studio } from "@/data/site";

export function ContactDock() {
  return (
    <FloatingContact
      phoneTel={studio.phoneTel}
      phoneDisplay={studio.phoneDisplay}
      whatsappHref={studio.whatsappUrl}
    />
  );
}
