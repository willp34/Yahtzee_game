
    class AchievementCard {
        constructor(){
            this.popup = document.getElementById('achievement-popup');

            if(!this.popup){
                 throw new Error('Achievement popup HTML was not found.');
            }
            this.title = document.getElementById('achievement-title');
            this.description = document.getElementById('achievement-description');
            this.icon = document.getElementById('achievement-icon');
            this.progressBar = document.getElementById('achievement-progress-bar');
            this.progressText = document.getElementById('achievement-progress-text');
            this.progressPercent = document.getElementById('achievement-progress-percent');

            this.closeButton = this.popup.querySelector('.achievement-close');
            this.continueButton = this.popup.querySelector('.achievement-continue');

            this.closeButton.addEventListener( "click", () => this.hide()) ;
            this.continueButton.addEventListener("click", () => this.hide());

            this.popup.addEventListener("click", event =>{
               if(event.target === this.popup){
                   this.hide();
                }
            });

            this.onKeyDown = event => {
                if(event.key ==='Escape' && this.isVisable()){
                    this.hide();
                }
            };

            document.addEventListener('keydown', this.onKeyDown);
        }

        show(definition, progress){
            const current = Number(progress.progress ?? 0);
            const target = Number(definition.target ?? 1);

            const safeTarget = Number.isFinite(target) && target > 0
            ? target
            : 1;

            const safeCurrent = Number.isFinite(current)
                ? Math.max(0, current)
                : 0;

            const percent = Math.min(
                100,
                Math.round((safeCurrent/safeTarget)*100)
            );
            this.title.textContent = definition.name;
            this.description.textContent = definition.description;
            this.icon.textContent = definition.icon || '🏆';

            this.progressText.textContent =
                `Progress: ${Math.min(safeCurrent, safeTarget)} / ${safeTarget}`;

            this.progressPercent.textContent = `${percent}%`;

            this.progressBar.setAttribute('aria-valuenow', percent);
            this.progressBar.style.width = `${percent}%`;

            this.popup.classList.add('is-visible');
            this.popup.setAttribute('aria-hidden', 'false');

            this.closeButton.focus();
        }
        hide(){
            this.popup.classList.remove('is-visible');
            this.popup.setAttribute('aria-hidden', 'true');
        }


        isVisable(){
            return this.popup.classList.contains('is-visible');
        }
    }

    const achievement_card = new AchievementCard();
