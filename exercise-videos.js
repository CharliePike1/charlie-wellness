// Demo videos from wger.de, licensed CC BY-SA 4.0 (see CREDITS.md). Stored in public/vid/<slug>.mp4 + .jpg poster.
const EX_VIDEOS = {
  "Band Chest Fly": "Seated_Cable_chest_fly",
  "Band Low-to-High Fly": "Low_Pulley_Cable_Fly",
  "Band Overhead Tricep Ext": "Overhead_Cable_Tricep_Extension",
  "Band Tricep Kickback": "Cable_Tricep_Kickback",
  "Barbell Back Squat": "Squats",
  "Bench Press": "Bench_Press",
  "Bulgarian Split Squat": "Bulgarian_Squat_with_Dumbbells",
  "DB Curl": "Biceps_Curls_With_Dumbbell",
  "DB Flat Press": "Benchpress_Dumbbells",
  "DB Lateral Raise": "Lateral_Raises",
  "DB Shoulder Press": "Shoulder_Press__Dumbbells",
  "DB Skull Crusher (floor)": "Skullcrusher_Dumbbells",
  "DB Slow Romanian Deadlift": "Romanian_Deadlift",
  "EZ-Bar Preacher Curl": "Preacher_Curls",
  "Face Pull (band)": "Facepull",
  "Flat Machine Chest Press": "Flat_Machine_Press",
  "Hack Squat": "Hack_Squats",
  "Hammer Curl": "Hammer_Curls",
  "Hamstring Curl (band)": "Leg_Curls__laying",
  "Hip Thrust (DB)": "Hip_Thrust",
  "Incline DB Press (30\u00b0)": "Incline_Bench_Press___Dumbbell",
  "Lat Pulldown": "Lat_Pull_Down__Straight_Back",
  "Overhead Cable Extension": "Overhead_Cable_Tricep_Extension",
  "Overhead DB Tricep Ext": "Dumbbell_Triceps_Extension",
  "Pull Ups": "Pull_ups",
  "Romanian Deadlift": "Romanian_Deadlift",
  "Seated Leg Curl": "Leg_Curls__sitting",
  "Seated Row (band/door)": "Seated_Cable_Row",
  "Single-Arm DB Row": "Bent_Over_Dumbbell_Rows__Single_Arm",
  "Standing Band Leg Curl": "Leg_Curls__standing",
  "Standing Calf Raise (machine)": "Standing_Calf_Raises",
  "Standing Overhead Press": "Overhead_Press",
  "Tricep Pushdown (band)": "Tricep_Rope_Pushdowns",
  "Weighted Lunges": "Dumbbell_Lunges_Standing",
  "Weighted Pull-Up": "Pull_ups",
};
const AUTHORS = {"Bench_Press": "Goulart", "Benchpress_Dumbbells": "Goulart", "Bent_Over_Dumbbell_Rows__Single_Arm": "Goulart", "Biceps_Curls_With_Dumbbell": "Goulart", "Bulgarian_Squat_with_Dumbbells": "Goulart", "Cable_Tricep_Kickback": "Goulart", "Dumbbell_Lunges_Standing": "Goulart", "Dumbbell_Triceps_Extension": "Goulart", "Facepull": "Goulart", "Flat_Machine_Press": "Goulart", "Hack_Squats": "Goulart", "Hammer_Curls": "Goulart", "Hip_Thrust": "Goulart", "Incline_Bench_Press___Dumbbell": "Goulart", "Lat_Pull_Down__Straight_Back": "Goulart", "Lateral_Raises": "Goulart", "Leg_Curls__laying": "Goulart", "Leg_Curls__sitting": "Goulart", "Leg_Curls__standing": "Goulart", "Low_Pulley_Cable_Fly": "Goulart", "Overhead_Cable_Tricep_Extension": "Goulart", "Overhead_Press": "Goulart", "Preacher_Curls": "Goulart", "Pull_ups": "Goulart", "Romanian_Deadlift": "Goulart", "Seated_Cable_Row": "Goulart", "Seated_Cable_chest_fly": "Goulart", "Shoulder_Press__Dumbbells": "Goulart", "Skullcrusher_Dumbbells": "Goulart", "Squats": "Goulart", "Standing_Calf_Raises": "Goulart", "Tricep_Rope_Pushdowns": "Goulart"};

// Real footage from Pexels (free license) for HIIT and cardio moves. [file, frame shape, note]
const STOCK = {
  "Jumping Jacks": ["jumping-jacks", "3 / 4"],
  "High Knees": ["high-knees", "3 / 4"],
  "Squat Jumps": ["squat-jumps", "3 / 4"],
  "Stair Jumps": ["stair-jumps", "3 / 4", "Shown on a box - use a step"],
  "Stair Jumps (intervals)": ["stair-jumps", "3 / 4", "Shown on a box - use a step"],
  "Jump Rope": ["jump-rope", "3 / 4"],
  "Jump Rope (continuous)": ["jump-rope", "3 / 4"],
  "Side Jump Lunges": ["jump-lunges", "3 / 4"],
  "Speed Squats": ["speed-squats", "3 / 4"],
  "Rapid Reverse Lunges": ["reverse-lunges", "3 / 4"],
  "Speed Lateral Lunges": ["lateral-lunges", "1 / 1"],
  "Lateral Lunge": ["lateral-lunges", "1 / 1"],
  "Fast Feet": ["fast-feet", "16 / 9", "Shown on a ladder - no ladder needed"],
  "Kettlebell Swings": ["kettlebell-swings", "16 / 9"],
  "Bicycle Crunches": ["bicycle-crunches", "16 / 9"],
  "Russian Twists": ["russian-twists", "16 / 9"],
  "Banded Bridge": ["banded-bridge", "16 / 9"],
};

const files = slug => {
  const base = `${import.meta.env.BASE_URL}vid/${slug}`;
  return { src:`${base}.mp4`, poster:`${base}.jpg` };
};

export const exVideo = name => {
  const stock = STOCK[name];
  if (stock) {
    const [slug, aspect, note] = stock;
    return { ...files(`px-${slug}`), aspect, stock:true, credit:`Video: Pexels${note ? ` · ${note}` : ""}` };
  }
  const slug = EX_VIDEOS[name];
  if (!slug) return null;
  return { ...files(slug), credit:`Video: ${AUTHORS[slug]} · wger.de · CC BY-SA 4.0` };
};
