import React from "react";

function QueueDisplay({ queue, onUpdate, onRemoval }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "Waiting":
        return "var(--warning)";
      case "serving":
        return "var(--success)";
      case "completed":
        return "var(--info)";
      default:
        return "var(--text)";
    }
  };
  return (
    <div className="queue-display">
      <h2>Current Queue</h2>
      {queue.length === 0 ? (
        <p className="empty-queue">No Customer data</p>
      ) : (
        <div className="queue-list">
          {queue.map((customer) => (
            <div className="queue-item" key={customer.id}>
              <div className="customer-info">
                <h3>{customer.name}</h3>
                <p>{customer.service}</p>
                <span
                  className="status"
                  style={{ color: getStatusColor(customer.status) }}
                >
                  {customer.status}
                </span>
              </div>
              <div className="actions">
                {customer.status === "Waiting" && (
                  <button
                    className="serve-btn"
                    onClick={() => onUpdate(customer.id, { status: "serving" })}
                  >
                    Serve
                  </button>
                )}
                {customer.status === "serving" && (
                  <button
                    className="complete-btn"
                    onClick={() =>
                      onUpdate(customer.id, { status: "completed" })
                    }
                  >
                    complete
                  </button>
                )}
                <button
                  className="remove-btn"
                  onClick={() => onRemoval(customer.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default QueueDisplay;
