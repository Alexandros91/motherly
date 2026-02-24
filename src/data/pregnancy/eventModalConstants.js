export const symptomsList = [
  "Ναυτία",
  "Κούραση",
  "Πονοκέφαλος",
  "Πόνος στη μέση",
  "Οίδημα (πρήξιμο)",
  "Καούρα",
  "Δυσκοιλιότητα",
  "Ζαλάδα",
  "Συχνουρία",
  "Αϋπνία",
  "Κράμπες",
  "Πόνος στο στήθος",
  "Διάθεση για συγκεκριμένες τροφές",
  "Άλλο..."
];

export const eventTypes = [
  { value: "social", label: "Social", color: "#E8B4C8" },
  { value: "doctor_appointment", label: "Ραντεβού με γιατρό", color: "#B8C9E8" },
  { value: "symptom_log", label: "Συμπτώματα", color: "#D3DFF2" },
  { value: "milestone", label: "Ορόσημο", color: "#F6DCE7" },
  { value: "reminder", label: "Απλή Υπενθύμιση", color: "#C9D6E8" }
];

export const notificationOptions = [
  { value: "none", label: "Χωρίς ειδοποίηση" },
  { value: 0, label: "Κατά την ώρα του event" },
  { value: 15, label: "15 λεπτά πριν" },
  { value: 30, label: "30 λεπτά πριν" },
  { value: 60, label: "1 ώρα πριν" },
  { value: 120, label: "2 ώρες πριν" },
  { value: 1440, label: "1 μέρα πριν" },
  { value: 2880, label: "2 μέρες πριν" },
  { value: 10080, label: "1 εβδομάδα πριν" }
];