import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

 const handleSubmit = async () => {
  const pipeline = { nodes, edges };

  const formData = new FormData();
  formData.append("pipeline", JSON.stringify(pipeline));

  try {
    const response = await fetch("http://localhost:8000/pipelines/parse", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    console.log("Server Response:", data);
    alert("Pipeline sent successfully!");
  } catch (err) {
    console.error("Request failed:", err);
    alert("Failed to send pipeline");
  }
};


  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
};
