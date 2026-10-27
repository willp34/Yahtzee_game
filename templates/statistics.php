
    <button id="closeStats" class="close-btn">✕</button>

    <h2>📊 Yahtzee Statistics</h2>

    <div class="stats-grid">
        <div class="stat-card">
            <span id="gamesPlayed">0</span>
            <p>Games Played</p>
        </div>

        <div class="stat-card">
            <span id="bestScore">0</span>
            <p>Best Score</p>
        </div>

        <div class="stat-card">
            <span id="averageScore">0</span>
            <p>Average Score</p>
        </div>

        <div class="stat-card">
            <span id="bonusPercent">0%</span>
            <p>Upper Bonus</p>
        </div>
    </div>

    <h3>Upper Bonus Progress</h3>

    <div class="progress-bar">
        <div id="bonusBar" class="progress-fill"></div>
        </div>

    <h3>Recent Scores</h3>
        <div id="scoreHistory"></div>

        <div class="dice-statistics">
            <h3>Dice Statistics</h3>

            <div class="dice-stat-grid">
                <div class="dice-stat">
                    <span>Total Rolls</span>
                    <strong id="statTotalRolls">0</strong>
                </div>

                <div class="dice-stat">
                    <span>Yahtzees</span>
                    <strong id="statYahtzees">0</strong>
                </div>

                <div class="dice-stat">
                    <span>Full Houses</span>
                    <strong id="statFullHouses">0</strong>
                </div>

                <div class="dice-stat">
                    <span>Small Straights</span>
                    <strong id="statSmallStraights">0</strong>
                </div>

                <div class="dice-stat">
                    <span>Large Straights</span>
                    <strong id="statLargeStraights">0</strong>
                </div>
            </div>
        </div>
    <button id="resetStats">Reset Statistics</button>

    </div>
