import "./CoachDashboard.css";

const Messages = () => {
  const messages = [
    { id: 1, from: "Ali", text: "I missed a session" },
    { id: 2, from: "Sara", text: "Can I change my diet plan?" },
  ];

  return (
    <div className="table-container" id="messages">
      <h3>Messages</h3>
      <ul>
        {messages.map(msg => (
          <li key={msg.id}><strong>{msg.from}</strong>: {msg.text}</li>
        ))}
      </ul>
    </div>
  );
};

export default Messages;
