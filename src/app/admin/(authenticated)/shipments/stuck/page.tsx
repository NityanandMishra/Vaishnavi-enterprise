import React from "react";
import { StuckShipmentsQueue } from "@/components/admin/shipping";

export const metadata = {
  title: "Stuck Shipments Exceptions",
};

export default function AdminStuckShipmentsPage() {
  return <StuckShipmentsQueue />;
}
