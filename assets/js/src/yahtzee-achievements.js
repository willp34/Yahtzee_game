    class Yahtzee_achievements {

        //constructor(){


        constructor(){
            this.store = achievementStore;//new YahtzeeAchievementStore();
            this.ready = this.store.ready ;
            this.achievements = {
                achievementDefinitions: this.store.definitions,
                achievementProgress: this.store.progress
                };

            this.checkers = {};
           // console.log("Achievements ", this.store.definitions);

            for(const [id,definition] of Object.entries(
                this.store.definitions)
            ){
                //console.log("award  ", definition);
                const progress =this.store.get(id);

             // console.log("progress object ", progress);
                this.checkers[id]  = AchievementFactory.create(definition,
                                                               progress);
            }

            console.log("Achievements Object: ", this.checkers);
        }


        unlock(id,achievementType)
        {

            const definition = this.store.definitions[id];
            const current = this.store.get(id);
            //console.log("CURRENT  ",current);
             if (!definition || !current || current.unlocked) {
                    return;
                }

            const achievement = achievementType;

            this.store.saveProgress(id, {
                progress: Number(achievement.progress) || 0,
                unlocked: achievement.unlocked === true
            });

            const progress = this.store.get(id);
            // Keep the shared object in sync with the store.
            this.achievements.achievementProgress = this.store.progress;

            achievement_card.show(definition  ,
                                  progress)

            //this.show(id);
        }

        checkAchievements(event, data){

            const GameStats = GameStatistics.getStatistics()
               console.log("Checker count:", Object.keys(this.checkers).length);
            for(const [id, checker] of Object.entries(this.checkers)){
               //

                if(checker){

                    const definition =this.achievements.achievementDefinitions[id];
                    const progress = this.achievements.achievementProgress[id];


                    if(definition.event !== event){
                        continue;
                    }

                    if(!progress || progress.unlocked){
                        continue;
                    }
                    // Only cumulative achievements use lifetime statistics
                    const achievementData = definition.type === "cumulative"
                        ? GameStats
                        : data;


                    if(checker.check(achievementData)){

                    //    console.log(checker);
                        this.unlock(id, checker);
                    }

                }

            }
        }

        show(id){
            const achievement = this.achievements[id];
            if(!achievement){
                return;
            }
             console.log(
                `Achievement unlocked: ${achievement.name}`
            );
        }
    }
