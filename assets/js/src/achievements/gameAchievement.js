    class GameOverAchievement extends Achievement {

        check(data){
            const {id,target} = this.definition;

            switch(id){
                case "double_trouble":
                case "triple_yahtzee":
                case "dice_deity":
                    return this.updateProgress(
                        data.yahtzees >= target ? 1 : 0
                    );

                case "full_scorecard":
                    return this.updateProgress(
                        Object.keys(data.used_scores ?? {}).length >= target ? 1 : 0
                    );

                case "no_zero_hero":
                    const scores = Object.values(data.used_scores ?? {});

                    return this.updateProgress(
                        scores.length === 13 && scores.every(score => Number(score) > 0) ? 1 : 0
                    );

                case "all_rounder":
                    const categoryScores = Object.values(data.used_scores ?? {});

                    return this.updateProgress(
                        categoryScores.length === 13 &&
                        categoryScores.every(score => Number(score) >= target) ? 1 : 0
                    );

                default:
                    return false;
            }
        }
    }
