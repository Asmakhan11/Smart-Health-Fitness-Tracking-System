const db = require("../db");

const generatePlanItems = async (plan_id, goaltypeid, startDate, endDate) => {
  let current = new Date(startDate);

  while (current <= endDate) {
    let itemType = "Mixed";
    let caloriesIntake = 2000;
    let caloriesBurn = 400;
    let duration = 45;
    let distance = 3;
    let sets = 3;
    let reps = 12;
    let note = "Stay consistent!";

    // 🎯 Goal-based logic
    if (goaltypeid == 1) { // Weight Loss
      caloriesIntake = 1800;
      caloriesBurn = 500;
      duration = 60;
      distance = 5;
      sets = 3;
      reps = 15;
      itemType = "Fat Burn Workout";
      note = "Focus on cardio + abs";
    } 
    else if (goaltypeid == 2) { // Muscle Gain
      caloriesIntake = 2600;
      caloriesBurn = 300;
      duration = 70;
      distance = 2;
      sets = 4;
      reps = 10;
      itemType = "Strength Training";
      note = "Lift heavy with proper form";
    }
    else if (goaltypeid == 3) { // Weight Gain
      caloriesIntake = 2800;
      caloriesBurn = 250;
      duration = 50;
      distance = 2;
      sets = 3;
      reps = 12;
      itemType = "Bulk Training";
      note = "Calorie surplus + strength";
    }

    await db.query(
      `INSERT INTO planitem 
      (plan_id, targetdate, itemtype, targetcaloriesintake, targetcaloriesburn,
       targetduration, targetdistance, targetsets, targetreps, note)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        plan_id,
        current,
        itemType,
        caloriesIntake,
        caloriesBurn,
        duration,
        distance,
        sets,
        reps,
        note
      ]
    );

    current.setDate(current.getDate() + 1);
  }
};

module.exports = generatePlanItems;
