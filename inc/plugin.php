<?php
class YG_Plugin
{
    private static $instance;

    public static function instance()
    {
        return self::$instance ??= new self();
    }

    private function __construct()
    {
        //require_once YG_PATH.'includes/class-assets.php';
       // require_once YG_PATH.'includes/class-shortcode.php';
        require_once YG_PATH.'inc/achievements.php';
        require_once YG_PATH.'inc/ajax.php';
        require_once YG_PATH.'inc/game.php';
        require_once YG_PATH.'inc/score-card.php';

        // Activate plug-in
        add_action('init',[$this, 'register_achievements_cpt']);
        add_action('wp_enqueue_scripts', [$this,'enqueue']);
        add_shortcode('yahtzee', [$this,'render_shortcode']);


        //Modal
        add_action('wp_footer', array($this, 'yg_achievementGained_ToastPanel'));
       // new YG_Shortcode();

        new YG_Ajax();


    }
    /** * Register the achievement custom post type. */
    public function register_achievements_cpt() {

        register_post_type('achievement', [
            'labels' => [
                'name' => 'Achievements',
                'singular_name' => 'Achievement'
            ],
            'public' => true,
            'has_archive' => true,
            'rewrite' => ['slug' => 'achievements'],
            'supports' => ['title' , 'editor', 'custom-fields'],
        ]);
        //new Achievements();
    }

    public function render_shortcode()
    {
        ob_start();

//        session_start();
        $rolls = $_SESSION['yahtzee_game']['rolls'] ?? 0;
        $turns = $_SESSION['yahtzee_game']['turns'] ?? 0;

        include YG_PATH.'templates/game.php';

        return ob_get_clean();
    }
    public function enqueue()
    {
        if (session_status() !== PHP_SESSION_ACTIVE) {
            session_start();
        }
        wp_enqueue_script(
            'lucide',
            'https://unpkg.com/lucide@latest/dist/umd/lucide.min.js',
            ['jquery'],
            '1.46.0',
            true
        );
        wp_enqueue_style(
            'yahtzee',
            YG_URL.'assets/css/game.css',
            [],
            $this->yg_asset_version('assets/css/game.css')
        );

        wp_enqueue_style(
            'yahtzee_design',
            YG_URL.'assets/css/yahtzee-game.css',
            [],
            $this->yg_asset_version('assets/css/yahtzee-game.css')
        );

        wp_enqueue_style(
            'yahtzee_statistics',
            YG_URL.'assets/css/yahtzee-statistics.css',
            [],
            $this->yg_asset_version('assets/css/yahtzee-statistics.css')
        );

        wp_enqueue_style(
            'yahtzee_achievement_card',
            YG_URL.'assets/css/achievement-card.css',
            [],
            $this->yg_asset_version('assets/css/achievement-card.css')
        );


        $yg_scripts = array(


            'yahtzee_game' =>'assets/js/src/yahtzee-game.js',
            'yahtzee_modal' =>'assets/js/src/yahtzee-statistics-modal.js',

            'yahtzee_mainGame' => 'assets/js/game.js',

            'yahtzee_api' =>'assets/js/src/yahtzee-api.js',
            'yahtzee_achievements' =>'assets/js/src/yahtzee-achievements.js',

             'yahtzee_achievement_store'  =>'assets/js/src/achievements/achievementStore.js',
             'yahtzee_achievements_factory' =>'assets/js/src/achievements/achievementFactory.js',
            'yahtzee_achievement' =>'assets/js/src/achievements/achievement.js',
            'yahtzee_achievements_category' => 'assets/js/src/achievements/categoryAchievement.js',
            'yahtzee_achievements_roll'=>
            'assets/js/src/achievements/rollAchievement.js',

            'yahtzee_achievements_gameOver'=>
            'assets/js/src/achievements/gameAchievement.js',
            'yahtzee_achievements_streak'=>
            'assets/js/src/achievements/streakAchievement.js',
            'yahtzee_achievements_cumulative'=>
            'assets/js/src/achievements/cumulativeAchievement.js',
            'yahtzee_achievements_target' =>'assets/js/src/achievements/targetAchievement.js',
            'yahtzee_achievement_card' =>'assets/js/src/achievements/achievementCard.js',
            'yahtzee_stats' =>'assets/js/src/yahtzee-statistics.js',
            'yahtzee_dice_stats' => 'assets/js/src/stats/yahtzee-dice-stats.js',
            'yahtzee_dice' => 'assets/js/src/yahtzee-dice.js',
            'yahtzee_scorecard_' =>'assets/js/src/yahtzee-sorecard.js',

            'yahtzee_Awards' => 'assets/js/src/awards/awardsPage.js',


        );
        foreach ($yg_scripts as $handle => $path) {
            $dependencies = ['jquery'];

            if ($handle === 'yahtzee_api') {
                $dependencies[] = 'yahtzee_mainGame';
            }

            if ($handle === 'yahtzee_achievement_store') {
                $dependencies[] = 'yahtzee_api';
            }
            wp_enqueue_script(
                    $handle,
                    YG_URL . $path,
                    $dependencies,
                    $this->yg_asset_version($path),
                    true
                );
            }

        wp_localize_script(
            'yahtzee_mainGame',
            'Yahtzee',
            [
                'initLucide' => true,
                'ajax_url' => admin_url('admin-ajax.php'),
                'nonce' => wp_create_nonce('yahtzee'),
                'score_board' =>  [
                    'used_scores' => $_SESSION['yahtzee_game']['scores'] ?? []
                ],
                'turns' => $_SESSION['yahtzee_game']['turns'] ?? 0,
                'upper_bonus' => $_SESSION['yahtzee_game']['upper_bonus'] ?? 0,
                'upper_section' => $_SESSION['yahtzee_game']['upper_section'] ?? 0,
                'lower_section' => $_SESSION['yahtzee_game']['lower_section'] ?? 0,
                'grand_total' => $_SESSION['yahtzee_game']['grand_total'] ?? 0 ,

            ]
        );

    }
    /**
     * Enqueue a local asset with automatic cache busting.
     */
    public function yg_asset_version($path) {
        $file = YG_PATH . $path;

        return file_exists($file) ? filemtime($file) : '1.0';
    }

    public function yg_achievementGained_ToastPanel(){


        $template = YG_PATH . 'templates/achievementsDisplays/achievementPopup.php';
        if (file_exists($template)) {
            include $template;
        }

    }
}
