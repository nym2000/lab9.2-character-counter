Reflection


Q: How did you handle state updates when the text changed?

Ans: TextInput.tsx contains the onTextChange callback to pass the data to calculateStats and updates state with setStats which refreshes the stats.


Q: What considerations did you make when calculating reading time?

Ans: I started by finding out the average words per minute reading speed for adults which seems to be a range of 200-300. I used 250 wpm for my calculation. The reading time was calculated by dividing the word count by 250, and the resulting decimal was then converted into Minutes:SecondsSeconds format.


Q: How did you ensure the UI remained responsive during rapid text input?

Ans: I do not believe I had take this into consideration. Despite the rapid text input, the calculation seemed to be small enough that there were any noticeable issues with the UI being unresponsive.


Q: What challenges did you face when implementing the statistics calculations?

Ans: Counting the word, specifically accounting for edge cases like multiple spaces, line breaks, etc. I found a more meaningful solution on Google that did what I needed it to do.