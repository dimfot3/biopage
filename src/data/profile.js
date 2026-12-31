export const profile = {
  name: "Dimitrios Fotiou",
  title: "Computer Vision Engineer",
  role: "MEng Electrical and Computer Engineer",
  location: "Thessaloniki, Greece",
  avatar: "images/dimfot.jpg", // kept relative; component will prepend BASE_URL
  email: "fotiou.dimitris3@gmail.com",
  socials: [
    {
      type: "github",
      label: "GitHub",
      url: "https://github.com/dimfot3",
    },
    {
      type: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/dimitrios-fotiou-a74200189",
    },
  ],
  about: [
    "I'm a computer vision engineer in Thessaloniki. At D-cube, I work on models that find surface defects on aluminum profiles for some of Europe's larger producers. The lines run fast, memory is limited, and the data keeps shifting as profiles and conditions change. So the models have to generalize well and adapt quickly.",
    "Before that, I worked on wildfire detection from drones at AUTh's AIIA Lab, using RGB and infrared cameras. We evaluated it on a real fire in Sardinia. As a student, I built the computer vision pipeline and sensor fusion for Thetis, Greece's first autonomous Formula Student car. The team placed 3rd in Skidpad and 4th in Dynamic Events at FS East, at the Hungaroring.",
    "Outside work I run long distances, on road and trail.",
  ],
};

export const athletic_profile = {
  name: "Dimitrios Fotiou",
  title: "Long Distance Runner",
  location: "Thessaloniki, Greece",
  avatar: "images/athliteic_prof2.jpg", // kept relative; component will prepend BASE_URL
  socials: [
    {
      type: "Strava",
      url: "https://www.strava.com/athletes/124511214",
    },
    {
      type: "ITRA",
      url: "https://itra.run/RunnerSpace/fotiou.dimitrios.6457398",
    },
  ],
  about: "I like long runs, and I like them more when there's a mountain.",
};
