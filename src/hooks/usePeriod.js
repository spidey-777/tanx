import { useState } from 'react';

function usePeriod() {
    const [cycleData, setCycleData] = useState({
        lastPeriodStart: new Date(2026, 0, 1), // Jan 1, 2026
        cycleLength: 28,
        periodLength: 5
    });

    const [moodEntries, setMoodEntries] = useState({});
    const [painEntries, setPainEntries] = useState({});

    const calculateNextPeriod = () => {
        const nextDate = new Date(cycleData.lastPeriodStart);
        nextDate.setDate(nextDate.getDate() + cycleData.cycleLength);
        return nextDate;
    };

    const getDaysUntilNextPeriod = () => {
        const today = new Date();
        const nextPeriod = calculateNextPeriod();
        const diffTime = nextPeriod - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    };

    const isPeriodDay = (date) => {
        const daysSinceStart = Math.floor((date - cycleData.lastPeriodStart) / (1000 * 60 * 60 * 24));
        const dayInCycle = daysSinceStart % cycleData.cycleLength;
        return dayInCycle >= 0 && dayInCycle < cycleData.periodLength;
    };

    const isPredictedPeriodDay = (date) => {
        const nextPeriod = calculateNextPeriod();
        const daysDiff = Math.floor((date - nextPeriod) / (1000 * 60 * 60 * 24));
        return daysDiff >= 0 && daysDiff < cycleData.periodLength;
    };

    const setTodayMood = (mood) => {
        const today = new Date().toDateString();
        setMoodEntries(prev => ({ ...prev, [today]: mood }));
    };

    const setTodayPain = (pain) => {
        const today = new Date().toDateString();
        setPainEntries(prev => ({ ...prev, [today]: pain }));
    };

    const getTodayMood = () => {
        const today = new Date().toDateString();
        return moodEntries[today];
    };

    const getTodayPain = () => {
        const today = new Date().toDateString();
        return painEntries[today];
    };

    return {
        cycleData,
        calculateNextPeriod,
        getDaysUntilNextPeriod,
        isPeriodDay,
        isPredictedPeriodDay,
        setTodayMood,
        setTodayPain,
        getTodayMood,
        getTodayPain
    };
}

export default usePeriod;
