import { useNavigate } from "react-router-dom";

const AdminPanel = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Admin Panel</h1>
      <button onClick={() => navigate("/admin_profile")}>Go to Admin Profile</button>
    </div>
  );
};

export default AdminPanel;
