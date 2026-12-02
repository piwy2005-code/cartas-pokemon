// Add future seasons here. No unpublished chapter is treated as a missed day.
export const seasons=[];
export const dailyChapters=seasons.flatMap(s=>s.chapters.map(c=>({...c,season:s.id})));
export const streakRewards=[5,10,20,30,40,50];
