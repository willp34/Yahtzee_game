
    class AchievementFactory {

        static create(definition, progress){

            switch(definition.type){
                case "total":

                    return new TargetAchievement(definition,progress);

                case "score":
                    return new CategoryAchievement(definition,progress);
                case "roll":
                       return new RollAchievement(definition,progress);

                case "collection":
                    break ;

                case "cumulative":
                    return new CumulativeAchievement(definition, progress)

                case "streak":
                    return new  StreakAchievement(definition, progress);
                case "gameOver":
                    return new GameOverAchievement(definition, progress)
                case "game":

            }
        }
    }
