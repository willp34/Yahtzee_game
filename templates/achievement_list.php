
<section id="awards-page" class="awards-page" hidden>
    <header class="awards-header">
        <div>
            <h1>Awards</h1>
            <p>Your achievements and progress</p>
            <a href="#" id="reset-achievements">Reset achievements</a>
        </div>

        <div id="awards-summary"></div>
    </header>

    <nav class="awards-filters" aria-label="Filter awards">
        <button type="button" data-filter="all" class="active">
            All active
        </button>
        <button type="button" data-filter="unlocked">
            Unlocked
        </button>
        <button type="button" data-filter="progress">
            In progress
        </button>
    </nav>

    <div id="awards-list" class="awards-list"></div>

    <p id="awards-empty" hidden>
        No awards to show yet. Keep rolling!
    </p>
</section>
