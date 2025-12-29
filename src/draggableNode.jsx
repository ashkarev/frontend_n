// draggableNode.jsx

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };

    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );

    event.dataTransfer.effectAllowed = "move";
    event.target.style.cursor = "grabbing";
  };

  const onDragEnd = (event) => {
    event.target.style.cursor = "grab";
  };

  return (
    <div
      className={type}
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={onDragEnd}
      style={{
        cursor: "grab",
        minWidth: "80px",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        borderRadius: "8px",
        backgroundColor: "#1C2536",
      }}
    >
      <span style={{ color: "#fff" }}>{label}</span>
    </div>
  );
};
