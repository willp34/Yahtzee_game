
    class CategoryAchievement extends Achievement  {

        /* constructor(definition){
            this.definition = definition;
        }
*/
        check(data){
            const scores = data.used_scores ?? {} ;
            const endOfGame = data.gameOver;
            const bonus = data.upper_bonus ?? 0;


            let value = -1;
            if(scores.length == 13 && (bonus == 35)){

                console("Bonus award  ")
                value = 1;
                return this.updateProgress(value);
            }
            const {category, target} = this.definition;
            const categoryKey = category.toLowerCase();

            if (!Object.hasOwn(scores, categoryKey)) return false;

             value = Number(scores[categoryKey]) ;
            console.log(category,", category ",value, scores.categoryKey);
            if(value == 0) return false


            return this.updateProgress(value);

            //return value >= Number(target);

        }
    }
