import RequestForm from "./components/RequestForm";
import HistoryList from "./components/HistoryList";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen bg-(--color-page-bg)">
      <header className="flex items-center justify-between bg-(--color-accent) px-5 py-3.75 text-white">
        <div className="text-[18px] font-bold">Postman Lite</div>
        <ThemeToggle />
      </header>
      <div className="flex h-[calc(100vh-51px)] flex-col lg:flex-row">
        <main className="flex-1 overflow-y-auto bg-(--color-surface) p-5">
          <RequestForm />
        </main>
        <aside className="w-full overflow-y-auto border-t border-(--color-border) bg-(--color-sidebar) p-5 lg:w-[300px] lg:border-l lg:border-t-0">
          <h3 className="mb-3.75 text-[14px] text-(--color-muted)">History</h3>
          <HistoryList />
        </aside>
      </div>
    </div>
  );
}
