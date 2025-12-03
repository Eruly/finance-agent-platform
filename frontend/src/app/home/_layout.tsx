import { Plus } from "lucide-react";
import { Outlet } from "react-router";
import { Button } from "@/components/ui/button";
import ScrollContainer from "@/components/valuecell/scroll/scroll-container";
import StockList from "./components/stock-list";
import StockSearchModal from "./components/stock-search-modal";

export default function HomeLayout() {
  return (
    <div className="flex flex-1 flex-col gap-6 overflow-hidden bg-gradient-to-br from-background via-background to-accent/5 py-6 pr-6 pl-3">
      <h1 className="font-bold text-4xl tracking-tight">
        <span className="gradient-text">👋 Welcome to ETRI!</span>
      </h1>

      <div className="flex flex-1 gap-4 overflow-hidden">
        <main className="h-full flex-1 overflow-hidden rounded-xl">
          <ScrollContainer className="h-full">
            <Outlet />
          </ScrollContainer>
        </main>

        <aside className="flex min-w-64 max-w-80 flex-col justify-between rounded-xl bg-card shadow-lg transition-smooth">
          <StockList />

          <StockSearchModal>
            <Button
              variant="secondary"
              className="mx-6 mb-6 font-semibold text-sm shadow-sm transition-smooth hover:bg-accent hover:shadow-md"
            >
              <Plus size={16} />
              종목 추가
            </Button>
          </StockSearchModal>
        </aside>
      </div>
    </div>
  );
}
