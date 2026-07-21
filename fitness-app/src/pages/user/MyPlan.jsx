import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/Navbar";
import "./MyPlan.css";

const MyPlan = () => {
  const [planItems, setPlanItems] = useState([]);
  const [startDate, setStartDate] = useState(null);
  const account_id = localStorage.getItem("account_id");

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/plan/user/${account_id}`)
      .then((res) => {
        setPlanItems(res.data.items);
        setStartDate(new Date(res.data.startdate));
      })
      .catch((err) => console.log(err));
  }, [account_id]);

  const getDayNumber = (targetDate) => {
    if (!startDate) return 0;
    const oneDay = 1000 * 60 * 60 * 24;
    const diff = Math.floor((new Date(targetDate) - startDate) / oneDay);
    return diff + 1;
  };

  const getWeekNumber = (dayNumber) => Math.ceil(dayNumber / 5);

  const weeks = planItems.reduce((acc, item) => {
    const dayNum = getDayNumber(item.targetdate);
    const weekNum = getWeekNumber(dayNum);
    if (!acc[weekNum]) acc[weekNum] = [];
    acc[weekNum].push(item);
    return acc;
  }, {});

  const getWeekClass = (weekNum) => {
    const classes = ["week-1", "week-2", "week-3"];
    return classes[(weekNum - 1) % 3];
  };

  return (
    <>
      <Navbar hideAuthButtons={true} showLogout={true} isUser={true}  showDashboardLink={true}/>

      <div className="plan-container">
        <h1>My Fitness Plan</h1>

        {planItems.length === 0 ? (
          <p>No plan found</p>
        ) : (
          Object.keys(weeks).map((weekNum) => (
            <div key={weekNum} className={`week-row ${getWeekClass(weekNum)}`}>
              <div className="week-label">Week {weekNum}</div>

              {weeks[weekNum].map((item) => {
                const workoutText = item.note
                  ? item.note.split("| Meals")[0]
                  : "";

                const mealsPart =
                  item.note && item.note.includes("Meals:")
                    ? item.note.split("Meals:")[1]
                    : null;

                return (
                  <div key={item.planitem_id} className="day-card">
                    <h4>
                      {new Date(item.targetdate).toLocaleDateString("en-US", {
                        weekday: "short",
                      })}
                    </h4>

                    <p><strong>Day {getDayNumber(item.targetdate)}</strong></p>
                    <p><strong>Calories Intake:</strong> {item.targetcaloriesintake}</p>
                    <p><strong>Calories Burn:</strong> {item.targetcaloriesburn}</p>
                    <p><strong>Workout Duration:</strong> {item.targetduration || "—"}</p>
                    <p><strong>Distance:</strong> {item.targetdistance || "—"}</p>
                    <p><strong>Sets/Reps:</strong> {item.targetsets || "—"} / {item.targetreps || "—"}</p>

                    {/* 🏋️ Workout Note */}
                    {workoutText && (
                      <p className="workout-note"><em>{workoutText}</em></p>
                    )}

                    {/* 🍽 Meals Section */}
                    {mealsPart && (
                      <div className="meals-section">
                        <p className="meal-title">🍽 Meals Plan</p>

                        {mealsPart.split(",").map((meal, index) => {
                          const mealNames = ["Breakfast", "Lunch", "Dinner"];
                          return (
                            <p key={index} className="meal-item">
                              <strong>{mealNames[index] || "Meal"}:</strong> {meal.trim()}
                            </p>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default MyPlan;
