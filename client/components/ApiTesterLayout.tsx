import { Sidebar } from './Sidebar';
import { MainContent } from './MainContent';

export function ApiTesterLayout() {
  return (
    <div className="h-screen bg-gray-50 flex">
      <Sidebar />
      <MainContent />
    </div>
  );
}
