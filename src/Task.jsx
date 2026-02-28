function Task({ name, deleteBtn }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "300px",
          padding: "15px 20px",
          margin: "10px 0",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <p>{name}</p>
        <button
          onClick={deleteBtn}
          style={{
            padding: "6px 12px",
            backgroundColor: "#f34e4e",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          Sterge
        </button>
      </div>
    </>
  );
}
export default Task;
