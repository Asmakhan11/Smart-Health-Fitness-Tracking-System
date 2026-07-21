import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./DietLog.css";

const DietLog = () => {
  const navigate = useNavigate();
  const account_id = localStorage.getItem("account_id");

  const [mealsList, setMealsList] = useState([]);
  const [selectedMeal, setSelectedMeal] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [items, setItems] = useState([]);
  const [mealType, setMealType] = useState("Breakfast");
  const [logDate, setLogDate] = useState(new Date().toISOString().split("T")[0]);

  // Load meals for dropdown
  useEffect(() => {
    axios.get("http://localhost:5000/api/diet/meals")
      .then(res => setMealsList(res.data))
      .catch(err => console.log(err));
  }, []);

  const addItem = () => {
    if (!selectedMeal) return alert("Select a meal");

    const mealObj = mealsList.find(m => m.meal_id === Number(selectedMeal));
    if (!mealObj) return alert("Meal not found");

    setItems(prev => [...prev, { meal_id: mealObj.meal_id, quantity: Number(quantity), mealName: mealObj.mealname }]);
    setSelectedMeal("");
    setQuantity(1);
  };

  const saveDiet = async () => {
    if (items.length === 0) return alert("Add at least one item");

    try {
      const res = await axios.post("http://localhost:5000/api/diet/add", {
        account_id,
        logDate,
        mealType,
        items
      });

      alert(`Saved! Calories: ${res.data.totalCalories}`);
      setItems([]);

      // Navigate to Goals page and refresh the specific date
      navigate("/user-dashboard", { state: { refreshDate: logDate } });
    } catch (err) {
      console.error(err);
      alert("Error saving diet");
    }
  };

  return (
  <>
  <Navbar hideAuthButtons={true} showLogout={true} isUser={true} showDashboardLink={true} />

  <div className="diet-container-wrapper">
    {/* Animated gradient background */}
    <div className="bg-animated"></div>

    {/* Floating orbs */}
    <div className="floating circle1"></div>
    <div className="floating circle2"></div>
    <div className="floating circle3"></div>

    {/* Main Diet Log Container */}
    <div className="diet-container">
      <h2>Diet Log</h2>

      <div className="diet-form">
        <label>Date</label>
        <input type="date" value={logDate} onChange={e => setLogDate(e.target.value)} />

        <label>Meal Type</label>
        <select value={mealType} onChange={e => setMealType(e.target.value)}>
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snacks</option>
        </select>

        <label>Select Food</label>
        <select value={selectedMeal} onChange={e => setSelectedMeal(e.target.value)}>
          <option value="">-- Choose Food --</option>
          {mealsList.map(m => (
            <option key={m.meal_id} value={m.meal_id}>
              {m.mealname} ({m.calories} cal)
            </option>
          ))}
        </select>

        <label>Quantity</label>
        <input type="number" min="1" value={quantity} onChange={e => setQuantity(Number(e.target.value))} />

        <button onClick={addItem}>Add Item</button>
      </div>

      <div className="diet-items ">
        <h3>Items Added</h3>
        {items.map((item, index) => (
          <p key={index}>{item.mealName} × {item.quantity}</p>
        ))}
      </div>

      <button className="btn-start" onClick={saveDiet}>Save Meal</button>
    </div>
  </div>
</>

  );
};

export default DietLog;
