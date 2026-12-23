// Extra exercises and ready-made routines.
// Exercise picks and several sets/reps come from @aestheticguyofficial's videos (Dec 2026), combined with standard strength guidelines.

const reel = id => `https://www.instagram.com/aestheticguyofficial/reel/${id}/`;
export const CREATOR_URL = "https://www.instagram.com/aestheticguyofficial/";

const X = (name, body, equip, sets, note) => ({ name, body, equip, sets, note });
export const PRO_EXERCISES = [
  X("Cable Lateral Raise", ["Shoulders"], "Gym", "3×10-15", "Cable set low, lift out to the side to shoulder height. Keeps tension on the side delts the whole rep."),
  X("DB Lateral Raise", ["Shoulders"], "Dumbbells", "3×12-15", "Slight lean forward, lead with the elbows, stop at shoulder height. Light weight, no swinging."),
  X("Weighted Pull-Up", ["Back", "Arms"], "Gym", "3×6-10", "Full hang to chin over the bar. Add weight once you own 10 clean reps."),
  X("Lat Pulldown", ["Back", "Arms"], "Gym", "3×8-12", "Chest up, drive the elbows down to your sides. Control the way back to a full stretch."),
  X("Band Lat Pulldown", ["Back", "Arms"], "Band", "3×10-12", "Anchor the band high, kneel, pull elbows to your ribs and squeeze the lats."),
  X("EZ-Bar Preacher Curl", ["Arms"], "Gym", "3×8-12", "Upper arms flat on the pad. Lower all the way, slow, and curl without lifting the elbows."),
  X("Overhead Cable Extension", ["Arms"], "Gym", "3×10-15", "Elbows high and still. Get the full stretch behind your head before pressing out."),
  X("Hack Squat", ["Legs", "Glutes"], "Gym", "3×8-10", "Back flat on the pad, go as deep as you can control, drive through the whole foot."),
  X("Barbell Back Squat", ["Legs", "Glutes"], "Gym", "4×5-8", "Brace before you descend. Depth you can control, knees tracking over toes."),
  X("Seated Leg Curl", ["Legs"], "Gym", "3×10-15", "Sitting stretches the hamstrings at the hip, which is why it beats lying curls for growth."),
  X("Standing Calf Raise (machine)", ["Legs"], "Gym", "3×10-15", "Pause in a deep stretch at the bottom, then all the way up onto the toes."),
  X("Kneeling Cable Crunch", ["Core"], "Gym", "3×10-15", "Curl your ribs toward your hips. Hips stay still; this is not a bow."),
  X("Band Kneeling Crunch", ["Core"], "Band", "3×12-15", "Band anchored high. Curl ribs to hips, exhale hard at the bottom."),
  X("Reverse EZ-Bar Curl", ["Grip", "Arms"], "Gym", "2×12-15", "Palms down. Builds the forearms and the brachialis that makes arms look thicker."),
  X("Flat Machine Chest Press", ["Chest", "Arms"], "Gym", "3×8-12", "Shoulder blades back and down. Press without letting the shoulders roll forward."),
  X("DB Flat Press", ["Chest", "Arms"], "Dumbbells", "3×8-12", "Elbows about 45° from your body. Deep stretch, then press up and slightly together."),
  X("DB Shoulder Press", ["Shoulders", "Arms"], "Dumbbells", "3×6-10", "Ribs down, press up and slightly in. Stop if your AC joint complains."),
  X("Push-Ups", ["Chest", "Core"], "Bodyweight", "3×10-20", "Body in one line, chest to the floor, full lockout."),
  X("Air Squats", ["Legs", "Glutes"], "Bodyweight", "3×15", "Sit between your heels, chest up, stand all the way tall."),
  X("Assisted Hang", ["Grip", "Back"], "Gym", "2×15s", "Hang with feet lightly on a box to take some weight. Add a few seconds each week."),
  X("Small Jumps", ["Legs"], "Bodyweight", "2×5", "Low, springy hops that load the bones. Land soft and stop if landing hurts."),
];


// S(home exercise, sets, gym exercise). Gym defaults to the home one.
const S = (home, sets, gym = home) => ({ home, gym, sets });

export const FULL_BODY = ["fullA", "fullB", "fullC"];
export const ROUTINES = [
  { id:"fullA", name:"Full Body A", sub:"Squat · incline press · row", color:"#D4F53C", cover:"Incline DB Press (30°)", title:["Full Body A"], source:reel("Dg_w0qzD11r"), slots:[
    S("Goblet Squat", "3×8-10", "Hack Squat"), S("Incline DB Press (30°)", "3×6-10"), S("Chest-Supported Row", "3×8-12"), S("Romanian Deadlift", "2×8-10"),
    S("DB Lateral Raise", "3×10-15", "Cable Lateral Raise"), S("Incline DB Curl", "2×8-12", "EZ-Bar Preacher Curl"), S("Overhead DB Tricep Ext", "2×10-15", "Overhead Cable Extension"), S("Farmer's Carry", "2×30s")] },
  { id:"fullB", name:"Full Body B", sub:"Hinge · pull-down · flat press", color:"#00E5CC", cover:"Romanian Deadlift", title:["Full Body B"], source:reel("Dg_w0qzD11r"), slots:[
    S("Romanian Deadlift", "3×6-10"), S("Band Lat Pulldown", "3×6-10", "Weighted Pull-Up"), S("DB Flat Press", "3×8-12", "Flat Machine Chest Press"), S("Bulgarian Split Squat", "3×8-12"),
    S("Single-Leg Sliding Curl", "3×10-15", "Seated Leg Curl"), S("DB Lateral Raise", "3×12-15", "Cable Lateral Raise"), S("Band Kneeling Crunch", "2×10-15", "Kneeling Cable Crunch"), S("Assisted Hang", "2×15s")] },
  { id:"fullC", name:"Full Body C", sub:"Glutes · calves · delts", color:"#FF8C42", cover:"Hip Thrust (DB)", title:["Full Body C"], source:reel("Dg_w0qzD11r"), slots:[
    S("DB Step-Up (stair)", "3×8-12", "Barbell Back Squat"), S("Incline DB Press (30°)", "3×8-12"), S("Single-Arm DB Row", "3×8-12", "Lat Pulldown"), S("Hip Thrust (DB)", "2×8-12"),
    S("Calf Raise", "3×10-15", "Standing Calf Raise (machine)"), S("DB Lateral Raise", "3×12-15", "Cable Lateral Raise"), S("Hammer Curl", "2×10-12"), S("Tricep Pushdown (band)", "2×10-12"), S("Band Kneeling Crunch", "2×10-15", "Kneeling Cable Crunch")] },
  { id:"vtaper", name:"V-Taper", sub:"Side delts · lats · upper chest", color:"#3D8EFF", cover:"Weighted Pull-Up", title:["V-Taper"], source:reel("DhPO45yvowp"), slots:[
    S("Band Lat Pulldown", "3×6-10", "Weighted Pull-Up"), S("Incline DB Press (30°)", "3×6-10"), S("DB Lateral Raise", "4×12-15", "Cable Lateral Raise"), S("Chest-Supported Row", "3×8-12"),
    S("DB Flat Press", "3×8-12", "Flat Machine Chest Press"), S("Face Pull (band)", "3×15")] },
  { id:"power", name:"Heavy Strength", sub:"Big lifts, 4 to 8 reps", color:"#FF3D1F", cover:"Barbell Back Squat", title:["Heavy Day"], source:reel("DhE77WXjxNH"), slots:[
    S("DB Flat Press", "4×5-8", "Bench Press"), S("Band Lat Pulldown", "4×6-10", "Pull Ups"), S("Goblet Squat", "4×5-8", "Barbell Back Squat"), S("Romanian Deadlift", "3×6-8"),
    S("DB Shoulder Press", "3×6-8", "Standing Overhead Press")] },
  { id:"arms", name:"Arms First", sub:"Train arms while you're fresh", color:"#B06EFF", cover:"EZ-Bar Preacher Curl", title:["Arms First"], source:reel("Dg9SniCvbxD"), slots:[
    S("Incline DB Curl", "3×8-12", "EZ-Bar Preacher Curl"), S("Overhead DB Tricep Ext", "3×10-12", "Overhead Cable Extension"), S("Hammer Curl", "3×10-12"),
    S("Tricep Pushdown (band)", "3×10-12"), S("Concentration Curl", "2×10-12"), S("DB Skull Crusher (floor)", "2×10-12")] },
  { id:"circuit", name:"20-Min Circuit", sub:"As many rounds as you can", color:"#FF5FA2", cover:"Push-Ups", title:["20 Min Circuit"], source:reel("DhE77WXjxNH"), slots:[
    S("Band Lat Pulldown", "20 min · 5 reps a round", "Pull Ups"), S("Push-Ups", "20 min · 10 reps a round"), S("Air Squats", "20 min · 15 reps a round")] },
  { id:"bone", name:"Bone Strength", sub:"Twice a week, e.g. Mon and Thu", color:"#E8C547", cover:"Weighted Lunges", title:["Bone Day"], source:reel("DhMybPBvUlj"), slots:[
    S("Goblet Squat", "2×8-12"), S("Romanian Deadlift", "2×8-12"), S("DB Shoulder Press", "2×8-12", "Standing Overhead Press"), S("Farmer's Carry", "2×20-30s"), S("Small Jumps", "2×5")] },
  { id:"tendon", name:"Tendon Care", sub:"Slow, controlled, shoulder to ankle", color:"#5BC8FF", cover:"Seated Leg Curl", title:["Tendon Care"], source:reel("DhKDC4Xj0uK"), slots:[
    S("External Rotation (band)", "2×12-15"), S("Tricep Pushdown (band)", "2×12"), S("DB Curl", "2×12"), S("Assisted Hang", "2×15s"), S("DB Step-Up (stair)", "2×8"), S("Calf Raise", "2×10")] },
  { id:"yoga", name:"Yoga Flow", sub:"Unwind and open up", color:"#B06EFF", cover:"World's Greatest Stretch", title:["Yoga Flow"], slots:[
    S("Cat-Cow (breath-led)", "10 breaths"), S("World's Greatest Stretch", "2×5 each side"), S("Child's Pose to Cobra Flow", "8 breaths"), S("Pigeon Pose", "60s each side"),
    S("Thread the Needle", "8 each side"), S("Supine Twist", "60s each side"), S("Seated Meditation Breathing", "3 min")] },
];
