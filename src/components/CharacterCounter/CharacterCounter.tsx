import React, { useState } from 'react';
import type { CharacterCounterProps, TextStats } from '../../types';
import { TextInput } from '../TextInput/TextInput';
import { StatsDisplay } from '../StatsDisplay/StatsDisplay';

// Average reading speed = 250 words per minute
const wpm = 250;

function calculateStats(text: string): TextStats {
    const characterCount = text.length;

    // Split on space
    const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
    const wordCount = text.trim() === '' ? 0 : words.length;

    const readingTime = wordCount / wpm;

    return { characterCount, wordCount, readingTime };
}

export const CharacterCounter: React.FC<CharacterCounterProps> = ({
    minWords,
    maxWords,
    targetReadingTime: _targetReadingTime,
}) => {
    const [stats, setStats] = useState<TextStats>({
        characterCount: 0,
        wordCount: 0,
        readingTime: 0,
    });

    // Recalculates stats on text change
    function handleTextChange(text: string) {
        setStats(calculateStats(text));
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <TextInput
                onTextChange={handleTextChange}
                placeholder="Start typing your content here..."
            />
            <StatsDisplay
                stats={stats}
                showReadingTime={true}
                minWords={minWords}
                maxWords={maxWords}
            />
        </div>
    );
};