
    class TargetAchievement extends Achievement {

       /* constructor(definition){
            this.definition = definition;
        }
*/
        check(data){
            const {stat, target} = this.definition;

            //console.log("total value ", data.grand_total,"  :: ",stat, "  ", target)
            const value = Number(data.grand_total ?? 0) ;
            //console.log("Target checked  ", this.definition)
            if(!Number.isFinite(value))  return false;

            /*this.definition.progress = Math.min(
                Math.Max(0,value),
                Number(target));
    */

            return this.updateProgress(value);
        }
    }
