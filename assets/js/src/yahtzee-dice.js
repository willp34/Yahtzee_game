//Dice Implementation
const POSITIONS = {
    1: [5],
    2: [1, 9],
    3: [1, 5, 9],
    4: [1, 3, 7, 9],
    5: [1, 3, 5, 7, 9],
    6: [1, 3, 4, 6, 7, 9]
};
class YahtzeeDice{
    constructor(container){
        this.container = container;
        this.timer = null;
        this.dice=[];
        this.held=[false,false,false,false,false];
        this.clickHandler = null;

        // Rolling sound
        // this.rollSound = new Audio("sounds/dice-roll.mp3");
        //this.rollSound.volume = 0.4;

    }
    setState(dice, held){
        this.dice = [...dice];
        this.held= [...held];
        this.render(this.clickHandler);
    }

    render(onClick =this.clickHandler, rolling=false) {

        this.container.innerHTML ='';
        this.clickHandler = onClick;
        this.dice.forEach((value, index) => {

            const wrapper = document.createElement('div');
            wrapper.className = 'die-wrapper';

            const die = document.createElement('div');
            die.className= 'die';

            if(this.held[index]){
                die.classList.add('held');
            }
            if (rolling && !this.held[index]) die.classList.add("rolling");

            this.drawFace(die,value)
            wrapper.appendChild(die);
            if(onClick){
                wrapper.addEventListener('click', () => onClick(index)  )
            }

            this.container.appendChild(wrapper);
        });
    }

    animateRoll(finalDice) {

        clearInterval(this.timer);

        // Identify dice that are not held.
        const rollingDice = this.held
        .map((held, i) => held ? null : i)
        .filter(i => i !== null);

        // Nothing to animate if every die is held.
        if (rollingDice.length === 0) {
            this.dice = [...finalDice];
            this.render(this.clickHandler);
            return Promise.resolve();
        }

        return new Promise(resolve => {

            if (navigator.vibrate) navigator.vibrate(20);

            const currentDice = [...this.dice];

            // Random stop order.
            rollingDice.sort(() => Math.random() - 0.5);

            // Animate only unheld dice.
            this.timer = setInterval(() => {

                rollingDice.forEach(index => {
                    currentDice[index] = Math.floor(Math.random() * 6) + 1;
                });

                this.dice = [...currentDice];
                this.render(this.clickHandler, true);

            }, 55);

            // Stop dice individually.
            rollingDice.forEach((index, order) => {

                setTimeout(() => {

                    currentDice[index] = finalDice[index];

                    this.dice = [...currentDice];
                    this.render(this.clickHandler);

                    const die = this.container.children[index]
                    .querySelector(".die");

                    die.classList.add("land");

                    setTimeout(() => {
                        die.classList.remove("land");
                    }, 350);

                    // Last die stops.
                    if (order === rollingDice.length - 1) {

                        clearInterval(this.timer);

                        setTimeout(() => {

                            this.dice = [...finalDice];
                            this.render(this.clickHandler);

                            resolve();

                        }, 60);
                    }

                }, 650 + order * 120);

            });

        });
    }


    drawFace(die ,value){

        die.innerHTML ='';
        // create 9 grid cells
        for(let i=1; i<=9 ; i++){

            const cell = document.createElement('div');
            cell.className='pip-cell';

            if(POSITIONS[value].includes(i)){
                const pip = document.createElement('div');
                pip.className = 'pip';
                cell.appendChild(pip);
            }
            die.appendChild(cell);
        }
    }

    toggleHold(index){

        this.held[index] = !this.held[index];
        const die = this.container.querySelectorAll(".die")[index];
        die.classList.toggle("held", this.held[index]);

        return this.held[index];
        //this.setHeld(index,held);
    }

}
