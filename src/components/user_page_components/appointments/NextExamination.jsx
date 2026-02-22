import { useState } from "react";
import AppointmentScheduled from "./AppointmentScheduled";
import AppointmentForm from "./AppointmentForm";
import AppointmentEmpty from "./AppointmentEmpty";
import DeleteConfirmModal from "./DeleteConfirmModal";

function NextExamination({ appointment, onUpdateAppointment }) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSaveAppointment = () => {
    if (selectedDate && selectedTime) {
      onUpdateAppointment({
        ...appointment,
        date: selectedDate,
        time: selectedTime
      });
      setShowDatePicker(false);
      setSelectedDate("");
      setSelectedTime("");
    }
  };

  const handleCancelEditing = () => {
    setShowDatePicker(false);
    setSelectedDate("");
    setSelectedTime("");
  };

  const handleEditAppointment = () => {
    setSelectedDate(appointment.date);
    setSelectedTime(appointment.time);
    setShowDatePicker(true);
  };

  const handleDeleteAppointment = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    onUpdateAppointment({ ...appointment, date: null, time: null });
    setShowDeleteConfirm(false);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div
      className="rounded-3xl shadow-xl p-8"
      style={{
        background: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
          style={{ background: "#D3DFF2" }}
        >
          <svg
            className="w-6 h-6"
            style={{ color: "#8FA4C4" }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
        </div>

        <div className="flex-1">
          <h3
            className="text-lg font-semibold mb-2"
            style={{ color: "#4A5568", fontFamily: "Georgia, serif" }}
          >
            Επόμενη εξέταση
          </h3>

          {showDatePicker ? (
            <AppointmentForm
              appointment={appointment}
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
              onSave={handleSaveAppointment}
              onCancel={handleCancelEditing}
            />
          ) : appointment.date && appointment.time ? (
            <AppointmentScheduled
              appointment={appointment}
              onEdit={handleEditAppointment}
              onDelete={handleDeleteAppointment}
            />
          ) : (
            <AppointmentEmpty
              appointmentName={appointment.name}
              onAddClick={() => setShowDatePicker(true)}
            />
          )}
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default NextExamination;