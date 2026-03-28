import { CompanyPage } from "@/features/company/company-page";

export default async function Page({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol } = await params;
  return <CompanyPage symbol={symbol} />;
}
