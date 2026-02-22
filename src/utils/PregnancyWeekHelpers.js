import weekMetadata from '../data/pregnancy/weekMetadata.json'
import babyData from '../data/pregnancy/babyData.json';
import motherDescriptions from '../data/pregnancy/motherDescriptions.json';
import symptomsData from '../data/pregnancy/symptomsData.json';
import warningSignsData from '../data/pregnancy/warningSignsData.json';
import tipsData from '../data/pregnancy/tipsData.json';
import examinationsData from '../data/pregnancy/examinationsData.json';

// Helper function to get data from week ranges
const getDataFromRange = (weekRanges, weekNum) => {
  const weekStr = weekNum.toString();
  
  // First check for exact match
  if (weekRanges[weekStr]) {
    return weekRanges[weekStr];
  }
  
  // Then check for range match (e.g., "1-6")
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

const pregnancyWeeksData = { weeks: mergeWeekData() };

export const getWeekData = (week) => {
  if (!week || week < 1 || week > 40) {
    return null;
  }
  return pregnancyWeeksData.weeks[week.toString()] || null;
};

export const getTrimester = (week) => {
  if (week <= 13) return 1;
  if (week <= 27) return 2;
  return 3;
};

export const getWeeksByTrimester = (trimester) => {
  const weeks = [];
  let startWeek, endWeek;
  
  switch(trimester) {
    case 1:
      startWeek = 1;
      endWeek = 13;
      break;
    case 2:
      startWeek = 14;
      endWeek = 27;
      break;
    case 3:
      startWeek = 28;
      endWeek = 40;
      break;
    default:
      return [];
  }
  
  for (let i = startWeek; i <= endWeek; i++) {
    const weekData = getWeekData(i);
    if (weekData) {
      weeks.push({ weekNumber: i, ...weekData });
    }
  }
  
  return weeks;
};

export const getBabySize = (week) => {
  const weekData = getWeekData(week);
  return weekData?.babySize || null;
};

export const getMilestones = (week) => {
  const weekData = getWeekData(week);
  return weekData?.babyDevelopment?.milestones || [];
};

export const getSymptoms = (week) => {
  const weekData = getWeekData(week);
  return weekData?.motherChanges?.symptoms || [];
};

export const getFunFact = (week) => {
  const weekData = getWeekData(week);
  return weekData?.funFact || null;
};

export default {
  getWeekData,
  getTrimester,
  getWeeksByTrimester,
  getBabySize,
  getMilestones,
  getSymptoms,
  getFunFact
};