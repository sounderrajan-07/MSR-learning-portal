import { Outlet } from 'react-router-dom';
export function StudentLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64">Sidebar</aside>
      <main className="flex-1 p-6"><Outlet /></main>
    </div>
  );
}
