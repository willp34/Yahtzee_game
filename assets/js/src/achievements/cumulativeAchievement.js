
      class CumulativeAchievement extends Achievement  {


          check(data){

            if (!data) return false;

            const {stat,target } = this.definition

            if(!stat || !target) return false ;

            console.log("Collective scores:", data);
              // Support nested statistics, e.g. diceStats.yahtzees
            const progress = stat.split(".").reduce(
                (obj, key) => obj?.[key],
                data
            );

            console.log("Collective scores:", progress);

            return this.updateProgress( Number(progress ?? 0))

        }
      }
