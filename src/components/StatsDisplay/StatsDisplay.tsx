import React from 'react';
import type { StatsDisplayProps } from '../../types';

// Formatting time as Min:Seconds
function formatReadingTime(minutes: number): string {
    const m = Math.floor(minutes);
    const s = Math.round((minutes - m) * 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

export const StatsDisplay: React.FC<StatsDisplayProps> = ({
    stats,
    showReadingTime = true,
    minWords,
    maxWords,
}) => {
    const { characterCount, wordCount, readingTime } = stats;

    // Green when within range, red otherwise
    const hasRange = minWords !== undefined || maxWords !== undefined;
    const inRange =
        (minWords === undefined || wordCount >= minWords) &&
        (maxWords === undefined || wordCount <= maxWords);
    const wordCountColor = !hasRange
        ? 'text-gray-900'
        : inRange
            ? 'text-green-500'
            : 'text-red-500';

    return (
        <div className="w-full border border-gray-200 rounded-lg p-4 mt-2 bg-white">
            <div className="flex justify-around items-start">
                {/* # of characters */}
                <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">Characters</p>
                    <p className="text-3xl font-bold text-gray-900">{characterCount}</p>
                </div>

                {/* # of words */}
                <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">Words</p>
                    <p className={`text-3xl font-bold ${wordCountColor}`}>{wordCount}</p>
                    {(minWords !== undefined || maxWords !== undefined) && (
                        <p className="text-xs text-gray-400 mt-1">
                            {minWords !== undefined && `Min: ${minWords}`}
                            {minWords !== undefined && maxWords !== undefined && ' | '}
                            {maxWords !== undefined && `Max: ${maxWords}`}
                        </p>
                    )}
                </div>

                {/* Reading Time */}
                {showReadingTime && (
                    <div className="text-center">
                        <p className="text-sm text-gray-500 mb-1">Reading Time</p>
                        <p className="text-3xl font-bold text-gray-900">
                            {formatReadingTime(readingTime)}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};