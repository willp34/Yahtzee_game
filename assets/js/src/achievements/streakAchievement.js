    class StreakAchievement extends Achievement  {

        check(data){
            const {target,min_score} = this.definition;

            const scoreHistory = data.scoreHistory;

            if(!target || min_score === undefined) return false;

            let currentStreak = 0;
            let bestStreak =0;

            // Find the longest qualifying streak

            for(const gameScore of scoreHistory){

                const score = Number(gameScore);

                if(score >= Number(min_score)){
                    currentStreak++;
                    bestStreak = Math.max(
                        bestStreak,
                        currentStreak
                    );
                }
                else{
                        currentStreak=0;
                }
            }
            console.log(
            this.definition.name,
            "Best streak:",
            bestStreak);
            return this.updateProgress(bestStreak);
        }
    }
