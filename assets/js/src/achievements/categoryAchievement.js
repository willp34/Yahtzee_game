
    class CategoryAchievement extends Achievement  {

        /* constructor(definition){
            this.definition = definition;
        }
*/
        check(data){
            const scores = data.used_scores ?? {} ;
            const endOfGame = data.gameOver;
            const bonus = data.upper_bonus ?? 0;

            const scores_length = Object.keys(scores).length
            let value = -1;
            if(scores_length == 13 ){
                console.log("used Scores ", scores_length)
                if(bonus >0){
                    console.log("Bonus award  ", bonus, "  ", this.definition)
                    value = 1;
                    return this.updateProgress(value);
                }

            }
            const {category, target} = this.definition;

            // Ensure this is a valid category achievement
            if (!category) {
                console.warn(
                    "Category achievement missing category:",
                    this.definition.id
                );
                return false;
            }
            const categoryKey = category.toLowerCase();

            if (!Object.hasOwn(scores, categoryKey)) return false;

             value = Number(scores[categoryKey]) ;
            //console.log(category,", category ",value, scores.categoryKey);
            if(value == 0) return false


            return this.updateProgress(value);

            //return value >= Number(target);

        }
    }
