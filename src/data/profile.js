export const profile = {
  name: "Dimitrios Fotiou",
  title: "Computer Vision Engineer · Perception for Robotics & Industry",
  role: "MEng Electrical and Computer Engineer",
  location: "Thessaloniki, Greece",
  avatar: "images/dimfot.jpg", // kept relative; component will prepend BASE_URL
  email: "fotiou.dimitris3@gmail.com",
  socials: [
    {
      type: "github",
      label: "@dimfot3",
      url: "https://github.com/dimfot3",
    },
    {
      type: "linkedin",
      label: "Dimitrios Fotiou",
      url: "https://www.linkedin.com/in/dimitrios-fotiou-a74200189",
    },
  ],
  about: [
    "I build perception systems that leave the lab and work in the field. I developed perception and sensor fusion for Greece's first autonomous Formula Student car, built multi-spectral wildfire detection for drones in the €11M EU TEMA project, and now deploy AI surface inspection on production lines for major aluminum producers at D-cube.",
    "I work across camera and LiDAR perception, simulation for testing and synthetic data (Gazebo, CARLA, Blender), and real-time GPU inference and serving (CUDA, TensorRT, Triton Inference Server, ROS2), taking models from simulation to systems that run on real hardware.",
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
      label: "@dimfot3",
      url: "https://www.strava.com/athletes/124511214",
    },
    {
      type: "ITRA",
      label: "Dimitrios Fotiou",
      url: "https://itra.run/RunnerSpace/fotiou.dimitrios.6457398",
    },
    // Uncomment if you want a CV link:
    // { type: "cv", label: "CV", url: "/cv_fotiou.pdf" },
  ],
  about:  "Somewhere between the first step and the last, running brings a kind of clarity I rarely find elsewhere.",
};
