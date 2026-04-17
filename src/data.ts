import { Heart, Baby, Activity, Brain, HeartPulse as HeartIcon, Baby as BabyIcon, Activity as ActivityIcon, Brain as BrainIcon } from "lucide-react";
import { Department, Doctor } from "./types";

export const doctors: Doctor[] = [
  {
    id: "d1",
    name: "Dr. Sarah Johnson",
    specialization: "Chief Cardiologist",
    department: "Cardiology",
    image: "https://picsum.photos/seed/doctor1/400/500",
    bio: "With over 15 years of experience in interventional cardiology, Dr. Johnson leads our heart care team.",
    availability: ["Monday", "Wednesday", "Friday"]
  },
  {
    id: "d2",
    name: "Dr. Michael Chen",
    specialization: "Cardiovascular Surgeon",
    department: "Cardiology",
    image: "https://picsum.photos/seed/doctor2/400/500",
    bio: "Specializing in minimally invasive heart surgeries and valve repairs.",
    availability: ["Tuesday", "Thursday"]
  },
  {
    id: "d3",
    name: "Dr. Emily Rodriguez",
    specialization: "Pediatrician",
    department: "Pediatrics",
    image: "https://picsum.photos/seed/doctor3/400/500",
    bio: "Dedicated to providing compassionate care for children from infancy through adolescence.",
    availability: ["Monday", "Tuesday", "Thursday", "Friday"]
  },
  {
    id: "d4",
    name: "Dr. David Smith",
    specialization: "Child Psychologist",
    department: "Pediatrics",
    image: "https://picsum.photos/seed/doctor4/400/500",
    bio: "Focusing on developmental milestones and behavioral health in children.",
    availability: ["Wednesday", "Friday"]
  },
  {
    id: "d5",
    name: "Dr. Lisa Wong",
    specialization: "Orthopedic Surgeon",
    department: "Orthopedics",
    image: "https://picsum.photos/seed/doctor5/400/500",
    bio: "Expert in sports medicine and joint replacement surgeries.",
    availability: ["Monday", "Tuesday", "Thursday"]
  },
  {
    id: "d6",
    name: "Dr. James Wilson",
    specialization: "Neurologist",
    department: "Neurology",
    image: "https://picsum.photos/seed/doctor6/400/500",
    bio: "Specializing in complex neurological disorders and brain trauma recovery.",
    availability: ["Monday", "Wednesday", "Friday"]
  }
];

export const departments: Department[] = [
  {
    id: "cardiology",
    name: "Cardiology",
    description: "Advanced heart care focusing on diagnosis, treatment, and prevention of cardiovascular diseases.",
    icon: "Heart",
    doctors: doctors.filter(d => d.department === "Cardiology")
  },
  {
    id: "pediatrics",
    name: "Pediatrics",
    description: "Specialized medical care for infants, children, and adolescents in a kid-friendly environment.",
    icon: "Baby",
    doctors: doctors.filter(d => d.department === "Pediatrics")
  },
  {
    id: "orthopedics",
    name: "Orthopedics",
    description: "Comprehensive care for bones, joints, ligaments, tendons, and muscles.",
    icon: "Activity",
    doctors: doctors.filter(d => d.department === "Orthopedics")
  },
  {
    id: "neurology",
    name: "Neurology",
    description: "Expert diagnosis and treatment for disorders of the nervous system.",
    icon: "Brain",
    doctors: doctors.filter(d => d.department === "Neurology")
  }
];

export const getIcon = (name: string) => {
  switch (name) {
    case "Heart": return Heart;
    case "Baby": return Baby;
    case "Activity": return Activity;
    case "Brain": return Brain;
    default: return Activity;
  }
};
