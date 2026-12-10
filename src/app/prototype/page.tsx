import type { Metadata } from "next";
import { SidebarPrototype } from "@/components/prototype/SidebarPrototype";

export const metadata: Metadata = {
  title: "UI Prototype",
  description:
    "Interactive prototype for sticky left sidebar navigation, expandable experience, and featured projects.",
};

export default function PrototypePage() {
  return <SidebarPrototype />;
}
