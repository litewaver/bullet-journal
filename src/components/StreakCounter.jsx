
import { useState, useEffect } from 'react';
import '../styles/StreakCounter.css';

// Get today's date in YYYY-MM-DD format
function getToday() {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Get yesterday's date
function getYesterday() {
    const date = new Date();

    date.setDate(date.getDate() - 1);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
}

// Calculate the initial streak using saved information
function getInitialStreak() {
    const today = getToday();
    const yesterday = getYesterday();

    try {
        const savedData = localStorage.getItem('journalStreak');

        if (!savedData) {
            return {
                streak: 1,
                longestStreak: 1,
                lastOpened: today
            };
        }

        const journalData = JSON.parse(savedData);

        let currentStreak = Number(journalData.streak) || 0;
        let bestStreak = Number(journalData.longestStreak) || 0;

        if (journalData.lastOpened === today) {
            // Already opened today. Keep the existing streak.
        } else if (journalData.lastOpened === yesterday) {
            // Opened yesterday, so increase the streak.
            currentStreak += 1;
        } else {
            // Missed a day, so start a new streak.
            currentStreak = 1;
        }

        bestStreak = Math.max(bestStreak, currentStreak);

        return {
            streak: currentStreak,
            longestStreak: bestStreak,
            lastOpened: today
        };

    } catch (error) {
        console.error('Could not load journal streak:', error);

        return {
            streak: 1,
            longestStreak: 1,
            lastOpened: today
        };
    }
}

function StreakCounter() {

    // Load the streak when the component initializes
    const [streakData] = useState(getInitialStreak);

    const [isVisible, setIsVisible] = useState(true);

    const { streak, longestStreak, lastOpened } = streakData;

    // Save the updated streak to localStorage
    useEffect(() => {
        localStorage.setItem(
            'journalStreak',
            JSON.stringify({
                streak,
                longestStreak,
                lastOpened
            })
        );
    }, [streak, longestStreak, lastOpened]);

    // Hide the notification when requested
    if (!isVisible) {
        return null;
    }

    return (
        <div className="streak-counter">

            <button
                className="streak-close"
                onClick={() => setIsVisible(false)}
                aria-label="Close streak notification"
            >
                ×
            </button>

            <h2>Journal Streak</h2>

            <p className="streak-number">
                🔥 {streak}
            </p>

            <p>Days in a row</p>

            <p>
                Longest Streak: {longestStreak} days
            </p>

        </div>
    );
}

export default StreakCounter;
