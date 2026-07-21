import { useEffect, useState } from "react";
import axios from "axios";

const Notifications = () => {
  const account_id = localStorage.getItem("account_id");
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/notifications/${account_id}`)
      .then((res) => setNotifications(res.data))
      .catch((err) => console.log(err));
  }, [account_id]);

  return (
    <div className="dashboard-card">
      <h2>Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications yet</p>
      ) : (
        notifications.map((n) => (
          <div key={n.notification_id} className={`notif ${n.notification_type}`}>
            <p>{n.message}</p>
            <small>{new Date(n.notification_date).toLocaleDateString()}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default Notifications;
