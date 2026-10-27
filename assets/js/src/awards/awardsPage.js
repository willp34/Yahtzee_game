    class YahtzeeAwardsPage {

        constructor(definition, progress){
            this.definitions = definition,
            this.AchievementState = progress;
            this.filter ='all';

            this.page = document.getElementById('awards-page');
            this.list = document.getElementById('awards-list');
            this.summary = document.getElementById('awards-summary');
            this.empty = document.getElementById('awards-empty');

            this.page.querySelectorAll('[data-filter]').forEach(button => {
                button.addEventListener('click', () =>{

                    this.filter =button.dataset.filter;
                    this.page.querySelectorAll('[data-filter]').forEach(item => {
                       item.classList.toggle('active',item === button);
                    });

                    this.render();
                })
            });
        }

        render(){
            const awards = Object.entries(this.definitions).map(([key, definition]) =>{
                const achievementState = this.AchievementState(key,definition) || {}  ;

               const current= Math.max(
                    0,
                    Number(achievementState.progress ) || 0
                )

                const target = Math.max(
                    1,
                    Number(definition.target ?? 1) || 1
                ) ;

                const unlocked = achievementState.unlocked === true;
                const percent = unlocked
                    ? 100
                    : Math.min(100, Math.round(current / target * 100));

                return { key, definition, current, target, unlocked, percent}
            }).filter(award => award.unlocked || award.current>0)
            console.log("Progress  ", awards);

            const unlockedCount = awards.filter(a => a.unlocked).length;

            this.summary.textContent=  `${unlockedCount} / ${Object.keys(this.definitions).length} unlocked`;

            const filtered = awards.filter( award => {
               if( this.filter === 'unlocked'){
                   return award.unlocked
                }

                if(this.filter === 'progress'){
                    return !award.unlocked  && award.current >0 ;
                }

                return true;
            });

            this.list.replaceChildren();
            filtered.forEach(award => {
                console.log("award show");
                const card = document.createElement('article');
                card.className = 'award-card' +
                     (award.unlocked ? ' is-unlocked' : '');
                const icon = document.createElement('div') ;
                icon.className = 'award-icon';
                icon.textContent = award.definition.icon || '🏆';

                const details = document.createElement('div');
                details.className = 'award-details';

                const title = document.createElement('h3');
                title.textContent = award.definition.name || award.key;

                const description = document.createElement('p');
                description.textContent = award.definition.description || '' ;

                const track = document.createElement('div');
                track.className = 'award-progress-track' ;

                const bar = document.createElement('div');
                bar.className = 'award-progress-bar';
                bar.style.width = `${award.percent}%`;

                track.append(bar);

                const  label = document.createElement('div');
                label.className = 'award-progress-label';

                const progress = document.createElement('span');
                progress.textContent = award.unlocked
                ? 'Unlocked'
                : `${award.current} / ${award.target}`;
                const percent = document.createElement('span');
                percent.textContent = `${award.percent}%`;

                label.append(progress, percent);
                details.append(title, description, track, label);
                card.append(icon, details);

                this.list.append(card);

            });
            this.empty.hidden = filtered.length > 0;
            this.list.hidden = filtered.length === 0;
        }
        show(){
            this.page.hidden = false;
            this.render();
        }

        hide(){
            this.page.hidden =true;
        }
    }
