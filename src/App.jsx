import "./App.css";
import { useState } from "react";
import QueueForm from "./components/QueueForm";
import QueueDisplay from "./components/QueueDisplay";

function App() {
  const [queue, setQueue] = useState([]);

  const addToQueue = (customer) => {
    setQueue([...queue, { id: Date.now(), ...customer, status: "Waiting" }]);
  };
  const updateQueue = (customerId, newInfo) => {
    setQueue(
      queue.map((customer) =>
        customer.id === customerId ? { ...customer, ...newInfo } : customer,
      ),
    );
  };
  const removeFromQueue = (customerId) => {
    setQueue(queue.filter((customer) => customer.id !== customerId));
  };
  return (
    <div className="App">
      <header>
        <h1>Queue Management</h1>
        <p>An efficent way to manage</p>
      </header>
      <main>
        <QueueForm onAdd={addToQueue} />
        <QueueDisplay
          queue={queue}
          onUpdate={updateQueue}
          onRemoval={removeFromQueue}
        />
      </main>
    </div>
  );
}

export default App;
