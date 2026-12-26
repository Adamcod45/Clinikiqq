import { notFound } from "next/navigation";
import Conversation from "../../../../../../components/section/hub/Conversation";
import { patientById } from "../../../../../../components/section/hub/util";

export const metadata = { title: "Chat | clinikiQ" };

export default async function ConversationPage({ params }: { params: Promise<{ patientId: string }> }) {
  const { patientId } = await params;
  if (!patientById(patientId)) notFound();
  return <Conversation patientId={patientId} />;
}
