
    class Yahtzee_modal {

        constructor(){
            this.messages = document.getElementById('message-dialog');

            //Modal
            this.modal = document.getElementById('rjf-modal');
            this.modalBody = document.getElementById('rjf-job-content');
            this.api = new YahtzeeAPI();

            this.bindEvents();
        }


        bindEvents(){

            //modal panel
            jQuery(document).on('click', '.yg-open-modal', (event) =>this.statistics_screen(event.currentTarget));
        }

        async statistics_screen(button){
            jQuery("#rjf-form").remove();
            jQuery(this.modalBody).html("Loading !!!!");
            // Open modal
            jQuery(this.modal).addClass('active');
            const popup = jQuery(button).data("popup");
            try{

                let popupContent = null;
                switch(popup){
                    case "statistics":

                        popupContent = await this.api.request("yg_statistics",
                        {"screen":"statistics"});
                        break;
                    case "achievements":

                        popupContent = await this.api.request("yg_statistics",
                                                              {"screen":"achievement_list"});
                        break;

                }

                //this.dice.stopAnimation();

                if(!popupContent || typeof popupContent.body !== "string"){
                    throw new Error("Invalid popup");
                }
                this.modalBody.innerHTML = popupContent.body;

                switch(popup){
                    case "statistics":
                        //STATISTICS
                        this.YahtzeeStats = new Yahtzee_statistics();
                        this.YahtzeeStats.loadStatistics();
                        break;
                    case "achievements":
                        const achievementsGained =   JSON.parse(
                            localStorage.getItem("achievementDefinitions") || 'null'
                        );


                        const awardsPage = new YahtzeeAwardsPage(
                            achievementsGained.achievementDefinitions,
                            (key) => {
                                return achievementsGained.achievementProgress?.[key] || {};
                            }
                        );

                        awardsPage.show();
                        break;

                }
            }
            catch(err){
                console.error(err);

                this.messages.style.display = "block";
                this.messages.textContent = err;
            }
            finally{

            }
        }
    }
