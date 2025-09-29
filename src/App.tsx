import "./App.css";
import { SidebarProvider } from "./components/ui/sidebar";
import Layout from "./components/layout/Layout";

function App() {
  return (
    <SidebarProvider>
      <Layout/>
    </SidebarProvider>
  );
}

export default App;
