export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  department: string;
  image: string;
  bio: string;
  availability: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
  doctors: Doctor[];
}

export interface Appointment {
  patientName: string;
  email: string;
  department: string;
  doctor: string;
  date: string;
  time: string;
}
