    class YahtzeeDiceStatistics {

        constructor(){
            this.reset();
        }

        reset(){
            this.diceStats = {
                totalRolls: 0,
                yahtzees: 0,
                fullHouses: 0,
                smallStraights: 0,
                largeStraights: 0
            };
        }

        updateDiceStatistics(dice) {

            if (!Array.isArray(dice) || dice.length !== 5) {
                console.warn("Invalid dice values:", dice);
                return;
            }

            this.diceStats.totalRolls++;

            const counts = {};

            dice.forEach(value => {
                counts[value] = (counts[value] || 0) + 1;
            });

            const values = Object.values(counts);

            // Yahtzee
            if (values.includes(5)) {
                this.diceStats.yahtzees++;
            }

            // Full House
            if (values.includes(3) && values.includes(2)) {
                this.diceStats.fullHouses++;
            }

            // Small Straight
            if (this.hasSmallStraight(dice)) {
                this.diceStats.smallStraights++;
            }

            // Large Straight
            if (this.hasLargeStraight(dice)) {
                this.diceStats.largeStraights++;
            }
        }

        hasSmallStraight(dice) {

            const unique = [...new Set(dice)].sort();

            const straights = [
                [1,2,3,4],
                [2,3,4,5],
                [3,4,5,6]
            ];

            return straights.some(straight =>
            straight.every(num => unique.includes(num))
            );
        }

        hasLargeStraight(dice) {

            const sorted = [...new Set(dice)].sort().join(",");

            return sorted === "1,2,3,4,5" || sorted === "2,3,4,5,6";
        }

        getStatistics() {
            return { ...this.diceStats };
        }

    }
