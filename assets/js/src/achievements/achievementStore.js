
    class YahtzeeAchievementStore{

        constructor(){

            this.api = new YahtzeeAPI();

            this.definitions= {};
            this.progress = {};
            this.ready = this.init();
            //console.log("MY Progress ", this.progress)
            // Ensure every definition has a progress entry.
           /* for (const key of Object.keys(this.definitions)) {
                this.progress[key] = {
                    ...(this.progress[key] || {}),
                    unlocked: this.progress[key]?.unlocked === true,
                    progress: Number(this.progress[key]?.progress) || 0
                };
            } */

        }
        async init(){
            this.definitions= this.read('achievementDefinitions', {});
            this.progress = this.read('achievementProgress',{});
            await this.getDatasource();
            this.saveAllProgress();
        }

        read(key, fallback ={} ){
            try{
                const value = localStorage.getItem(key);

                return value ? JSON.parse(value) : fallback;
            }
            catch(error){

                console.error(`Unable to read ${key}`, error);

                return fallback;
            }

        }
        async getDatasource() {
            const definitionsMissing =
            Object.keys(this.definitions).length === 0;

            const progressMissing =
            Object.keys(this.progress).length === 0;

            // Nothing to fetch if both already exist.
            if (!definitionsMissing && !progressMissing) return;

            try {
                const response = await this.api.request("yg_achievements");
                const data = response?.achievements;

                if (!data) {
                    throw new Error("Achievement datasource not found.");
                }

                if (definitionsMissing && data.achievementDefinitions) {
                    this.definitions = data.achievementDefinitions;

                    localStorage.setItem(
                        "achievementDefinitions",
                        JSON.stringify(this.definitions)
                    );
                }

                if (progressMissing && data.achievementProgress) {
                    this.progress = data.achievementProgress;

                    localStorage.setItem(
                        "achievementProgress",
                        JSON.stringify(this.progress)
                    );
                }
            } catch (error) {
                console.error("Failed to load achievements:", error);
            }
        }

        get(key){
            const definition = this.definitions[key];

            if(!definition) return null ;
            const state = this.progress[key] || {};

            return {
                ...definition,
                ...state,
                key,
                unlocked : state.unlocked === true,
                progress: Number(state.progress) || 0
            };
        }

        getVisible() {

            const achievements = Object.keys(this.definitions)
            .map(key => this.get(key));

            const visible = achievements.filter(achievement =>
            achievement &&
            (achievement.unlocked || achievement.progress > 0)
            );

            return visible;
        }

        saveProgress(key, state){
             this.progress[key] = {
                ...this.progress[key],
                ...state
            };

            localStorage.setItem(
                'achievementProgress',
                JSON.stringify(this.progress)
            );
        }

        saveAllProgress() {
            try {
                localStorage.setItem(
                    'achievementProgress',
                    JSON.stringify(this.progress)
                );
            } catch (error) {
                console.error('Unable to save achievement progress:', error);
            }
        }
    }
   const achievementStore = new YahtzeeAchievementStore();
