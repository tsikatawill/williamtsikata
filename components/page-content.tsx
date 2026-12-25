import { Header } from "@/components/header";

export function PageContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div className="flex-1">
        <div className="container">{children}</div>
      </div>
    </>
  );
}
