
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
            this.saveAllDefinitions();
            this.saveAllProgress();
            return this;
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

            try {


                const response = await this.api.request("yg_achievements");

                // Support either response structure
                const data = response?.achievements ?? response;

                if (!data) {
                    throw new Error("Achievement datasource not found.");
                }
                // ==========================================
                // MERGE ACHIEVEMENT DEFINITIONS
                // ==========================================

                if (
                    data.achievementDefinitions &&
                    Object.keys(data.achievementDefinitions).length > 0
                ) {

                    this.definitions = {
                        ...data.achievementDefinitions,
                        ...this.definitions
                    };

                }
                // ==========================================
                // MERGE ACHIEVEMENT PROGRESS
                // ==========================================

                if (
                    data.achievementProgress &&
                    typeof data.achievementProgress === 'object'
                ){

                    const remoteProgress = data.achievementProgress;

                    const mergedProgress = { ...remoteProgress };

                    // Preserve existing local progress
                    for (const key of Object.keys(this.progress)) {

                        mergedProgress[key] = {
                            ...(remoteProgress[key] || {}),
                            ...this.progress[key]
                        };

                    }

                    this.progress = mergedProgress;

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

            if (!key || !state) return;

            this.progress[key] = {
                ...(this.progress[key] || {}),
                ...state
            };
            this.saveAllProgress();
        }

        saveAllDefinitions() {

            try {

                localStorage.setItem(
                    'achievementDefinitions',
                    JSON.stringify(this.definitions)
                );

            } catch (error) {

                console.error('Unable to save achievement definitions:', error);

            }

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
