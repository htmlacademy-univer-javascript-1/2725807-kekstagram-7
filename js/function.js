const isMeetingInWorkingDay = (workStart, workEnd, meetingStart, duration) => {
  const parseTime = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const dayStart = parseTime(workStart);
  const dayEnd = parseTime(workEnd);
  const start = parseTime(meetingStart);
  const end = start + duration;

  return start >= dayStart && end <= dayEnd;
};
isMeetingInWorkingDay('08:00', '17:30', '14:00', 90);
isMeetingInWorkingDay('8:0', '10:0', '8:0', 120);
isMeetingInWorkingDay('08:00', '14:30', '14:00', 90);
isMeetingInWorkingDay('14:00', '17:30', '08:0', 90);
isMeetingInWorkingDay('8:00', '17:30', '08:00', 900);
