import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import RegistrationForm from "./components/RegistrationForm";
import "./App.css";

export default function App() {
  return (
    <div style={{ display: "flex", alignItems: "flex-start" }}>
      <Sidebar />

      <div style={{ flex: 1, paddingLeft: "20px" }}>
        <Header img={{ src: "/SharingFood.jpg", alt: "Fresh Food Banner" }} />
        <RegistrationForm />
      </div>
    </div>
  );
}
