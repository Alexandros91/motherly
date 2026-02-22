import weekMetadata from "./pregnancy/weekMetadata.json";
import babyData from "./pregnancy/babyData.json";
import motherDescriptions from "./pregnancy/motherDescriptions.json";
import symptomsData from "./pregnancy/symptomsData.json";
import warningSignsData from "./pregnancy/warningSignsData.json";
import tipsData from "./pregnancy/tipsData.json";
import examinationsData from "./pregnancy/examinationsData.json";

const getDataFromRange = (weekRanges, weekNum) => {
  const weekStr = weekNum.toString();
  
  if (weekRanges[weekStr]) {
    return weekRanges[weekStr];
  }
  
  for (const [key, value] of Object.entries(weekRanges)) {
    if (key.includes('-')) {
      const [start, end] = key.split('-').map(Number);
      const week = Number(weekNum);
      if (week >= start && week <= end) {
        return value;
      }
    }
  }
  
  return null;
};

const mergeWeekData = () => {
  const weeks = {};
  
  Object.keys(weekMetadata.weeks).forEach((weekNum) => {
    weeks[weekNum] = {
      ...weekMetadata.weeks[weekNum],
      ...babyData.weeks[weekNum],
      motherChanges: {
        ...motherDescriptions.weeks[weekNum],
        ...getDataFromRange(symptomsData.weekRanges, weekNum),
        ...getDataFromRange(warningSignsData.weekRanges, weekNum)
      },
      ...getDataFromRange(tipsData.weekRanges, weekNum),
      ...examinationsData.weeks[weekNum]
    };
  });
  
  return weeks;
};

export const weekSummaries = mergeWeekData();

export const examinationSchedule = {};
Object.keys(weekSummaries).forEach((weekNum) => {
  const week = weekSummaries[weekNum];
  if (week.examinations && week.examinations.length > 0) {
    examinationSchedule[weekNum] = week.examinations[0].name;
  }
});