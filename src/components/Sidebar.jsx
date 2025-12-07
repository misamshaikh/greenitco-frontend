
const Sidebar = ({ active, onChange }) => {
  const folders = ["Compose", "Inbox"];
  return (
    <div className="email-folders">
      {folders.map((f) => (
        <div
          key={f}
          className={`folder ${f === active ? "active" : ""}`}
          onClick={() => onChange(f)}
        >
          {f}
        </div>
      ))}
    </div>
  );
};
export default Sidebar;
