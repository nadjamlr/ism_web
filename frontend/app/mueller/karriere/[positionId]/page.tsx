// Open Position Detail Page
// Author: Nadja Müller


// Imports
import SectionHeader from "@/components/SectionHeader";
import SectionPositionDetail from "@/components/SectionPositionDetail";
import OpenPositions from "@/data/content/OpenPosition.json";
import { OpenPositionProps } from "@/types/openPosition";
import { notFound } from "next/navigation";


export default async function PositionDetailPage({ params }
  : {
    params: Promise<{ positionId: string }>;
  }) {

  const positionId = (await params).positionId;

  const position = OpenPositions.OpenPositions.find(
    (item: OpenPositionProps) => item.id === positionId
  );

  if (!position) {
    notFound();
  }

  return (
    <main className="main">

      <SectionHeader
        line1="BEWERBUNG"
        line2={position.title}
      />

      <SectionPositionDetail position={position} />

    </main>
  );
}
