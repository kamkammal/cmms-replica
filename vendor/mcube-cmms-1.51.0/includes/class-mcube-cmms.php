<?php
/**
 * Main plugin class.
 *
 * The app itself is a self-contained bundle (admin/css/mcube.css +
 * admin/js/mcube.js + templates/app.php). This class only does the WordPress
 * plumbing: the admin menu entry, the full-screen admin layout, the asset
 * handles and the [mcube_cmms] shortcode.
 *
 * @package M-CUBE CMMS
 */

defined( 'ABSPATH' ) || exit;

if ( ! class_exists( 'MCUBE_CMMS' ) ) {

	/**
	 * Class MCUBE_CMMS
	 */
	final class MCUBE_CMMS {

		/**
		 * Admin menu slug.
		 */
		const SLUG = 'mcube-cmms';

		/**
		 * Script / style handles.
		 */
		const HANDLE_STYLE   = 'mcube-cmms';
		const HANDLE_ADMIN   = 'mcube-cmms-admin';
		const HANDLE_SCRIPT  = 'mcube-cmms-app';
		const HANDLE_FRONT   = 'mcube-cmms-front';

		/**
		 * Singleton instance.
		 *
		 * @var MCUBE_CMMS|null
		 */
		private static $instance = null;

		/**
		 * Hook suffix of the top level screen.
		 *
		 * @var string
		 */
		private $hook_suffix = '';

		/**
		 * Whether the assets were already enqueued on this request.
		 *
		 * @var bool
		 */
		private $enqueued = false;

		/**
		 * Get the instance.
		 *
		 * @return MCUBE_CMMS
		 */
		public static function instance() {
			if ( null === self::$instance ) {
				self::$instance = new self();
			}
			return self::$instance;
		}

		/**
		 * Wire up WordPress.
		 */
		private function __construct() {
			add_action( 'plugins_loaded', array( $this, 'load_textdomain' ) );
			add_action( 'admin_menu', array( $this, 'register_menu' ) );
			add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin' ) );
			add_filter( 'admin_body_class', array( $this, 'admin_body_class' ) );
			add_shortcode( 'mcube_cmms', array( $this, 'render_shortcode' ) );
			add_action( 'admin_init', array( $this, 'maybe_render_embed' ) );
		}

		/**
		 * Translations.
		 *
		 * @return void
		 */
		public function load_textdomain() {
			load_plugin_textdomain( 'mcube-cmms', false, dirname( plugin_basename( MCUBE_CMMS_FILE ) ) . '/languages' );
		}

		/**
		 * Capability required to open the app. Filterable so a site can hand the
		 * CMMS to a custom role instead of every logged-in user.
		 *
		 * @return string
		 */
		public function capability() {
			return (string) apply_filters( 'mcube_cmms_capability', 'read' );
		}

		/**
		 * Register the menu entry.
		 *
		 * @return void
		 */
		public function register_menu() {
			$cap = $this->capability();

			$this->hook_suffix = add_menu_page(
				__( 'M-CUBE CMMS', 'mcube-cmms' ),
				__( 'M-CUBE CMMS', 'mcube-cmms' ),
				$cap,
				self::SLUG,
				array( $this, 'render_page' ),
				'dashicons-screenoptions',
				2
			);

			/*
			 * Re-register the same slug as a submenu so the menu stays highlighted
			 * and a duplicate "M-CUBE CMMS" item is not added by WordPress.
			 */
			add_submenu_page(
				self::SLUG,
				__( 'M-CUBE CMMS', 'mcube-cmms' ),
				__( 'Open app', 'mcube-cmms' ),
				$cap,
				self::SLUG,
				array( $this, 'render_page' )
			);
		}

		/**
		 * Is the current request our admin screen?
		 *
		 * @return bool
		 */
		private function is_app_screen() {
			if ( ! is_admin() ) {
				return false;
			}
			$page = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			return self::SLUG === $page;
		}

		/**
		 * Enqueue the bundle on our screen only.
		 *
		 * @param string $hook_suffix Current admin page hook.
		 * @return void
		 */
		public function enqueue_admin( $hook_suffix ) {
			if ( $hook_suffix !== $this->hook_suffix && ! $this->is_app_screen() ) {
				return;
			}

			/*
			 * In frame mode the outer page only needs the framing CSS — the app
			 * (and its script) lives in the iframe's own document.
			 */
			if ( $this->use_frame() ) {
				wp_enqueue_style(
					self::HANDLE_ADMIN,
					MCUBE_CMMS_URL . 'admin/css/mcube-admin.css',
					array(),
					MCUBE_CMMS_VERSION
				);
			} else {
				$this->enqueue( 'admin' );
			}

			/*
			 * The app owns the whole viewport: drop the notices, footer text and
			 * screen options so nothing renders above or below it.
			 */
			remove_all_actions( 'admin_notices' );
			remove_all_actions( 'all_admin_notices' );
			remove_action( 'admin_footer', 'wp_print_admin_notice_templates' );
			add_filter( 'admin_footer_text', '__return_empty_string' );
			add_filter( 'update_footer', '__return_empty_string', 11 );
			add_filter( 'screen_options_show_screen', '__return_false' );
		}

		/**
		 * Register and enqueue the bundle.
		 *
		 * @param string $context 'admin' or 'front'.
		 * @return void
		 */
		private function enqueue( $context = 'admin' ) {
			wp_enqueue_style(
				self::HANDLE_STYLE,
				MCUBE_CMMS_URL . 'admin/css/mcube.css',
				array(),
				MCUBE_CMMS_VERSION
			);

			if ( 'admin' === $context ) {
				wp_enqueue_style(
					self::HANDLE_ADMIN,
					MCUBE_CMMS_URL . 'admin/css/mcube-admin.css',
					array( self::HANDLE_STYLE ),
					MCUBE_CMMS_VERSION
				);
			} else {
				wp_enqueue_style(
					self::HANDLE_FRONT,
					MCUBE_CMMS_URL . 'admin/css/mcube-front.css',
					array( self::HANDLE_STYLE ),
					MCUBE_CMMS_VERSION
				);
			}

			wp_enqueue_script(
				self::HANDLE_SCRIPT,
				MCUBE_CMMS_URL . 'admin/js/mcube.js',
				array(),
				MCUBE_CMMS_VERSION,
				true
			);

			$this->enqueued = true;
		}

		/**
		 * Add the page class used by mcube-admin.css.
		 *
		 * @param string $classes Existing classes.
		 * @return string
		 */
		public function admin_body_class( $classes ) {
			if ( ! $this->is_app_screen() ) {
				return $classes;
			}
			return trim( $classes . ' mcube-app-page' );
		}

		/**
		 * Print the app shell.
		 *
		 * @param string $extra_class Extra wrapper classes.
		 * @return void
		 */
		private function app_markup( $extra_class = '' ) {
			$class = trim( 'mcube-app ' . $extra_class );
			echo '<div id="mcube-app" class="' . esc_attr( $class ) . '">';
			include MCUBE_CMMS_DIR . 'templates/app.php';
			echo '</div>';
		}

		/**
		 * Admin screen callback.
		 *
		 * @return void
		 */
		public function render_page() {
			if ( ! current_user_can( $this->capability() ) ) {
				wp_die( esc_html__( 'You do not have permission to open the CMMS.', 'mcube-cmms' ), 403 );
			}

			if ( ! $this->use_frame() && ! $this->enqueued ) {
				$this->enqueue( 'admin' );
			}

			if ( ! $this->use_frame() ) {
				$this->app_markup();
				return;
			}

			$this->frame_markup();
		}

		/**
		 * Should the admin screen host the app inside an isolated frame?
		 *
		 * The app is a full-screen SPA with its own stylesheet; running it inside
		 * an iframe guarantees that no theme, plugin or wp-admin rule can reach
		 * into it. Filter to false to render it straight into the admin page.
		 *
		 * @return bool
		 */
		public function use_frame() {
			return (bool) apply_filters( 'mcube_cmms_frame', true );
		}

		/**
		 * URL of the bare app document the frame loads.
		 *
		 * @return string
		 */
		private function embed_url() {
			$args = array(
				'page'        => self::SLUG,
				'mcube_embed' => '1',
			);

			// `&mcube_reset=1` on the CMMS address wipes the saved state.
			if ( ! empty( $_GET['mcube_reset'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				$args['mcube_reset'] = '1';
			}

			$url = add_query_arg( $args, admin_url( 'admin.php' ) );

			return (string) apply_filters( 'mcube_cmms_embed_url', $url );
		}

		/**
		 * Print the frame (and the glue that keeps the address bar in sync with
		 * the app's hash routes so deep links keep working).
		 *
		 * @return void
		 */
		private function frame_markup() {
			$src = $this->embed_url();
			?>
			<iframe id="mcube-frame" class="mcube-frame" src="<?php echo esc_url( $src ); ?>"
				title="<?php esc_attr_e( 'M-CUBE CMMS', 'mcube-cmms' ); ?>" allow="clipboard-write"></iframe>
			<script>
			( function () {
				var frame = document.getElementById( 'mcube-frame' );
				if ( ! frame ) { return; }
				/* after a data reset, drop the one-shot flag from the address bar so
				   the next reload keeps whatever the user does next */
				if ( /[?&]mcube_reset=1/.test( window.location.search ) ) {
					try {
						var clean = new URL( window.location.href );
						clean.searchParams.delete( 'mcube_reset' );
						history.replaceState( null, '', clean.pathname + clean.search + clean.hash );
					} catch ( e ) {}
				}
				var base = frame.getAttribute( 'src' );
				/* carry a deep link into the frame (#/assets/list …) */
				if ( window.location.hash ) { frame.src = base + window.location.hash; }
				function mirror() {
					try {
						history.replaceState( null, '', window.location.pathname + window.location.search +
							( frame.contentWindow.location.hash || '' ) );
					} catch ( e ) {}
				}
				frame.addEventListener( 'load', function () {
					try {
						frame.contentWindow.addEventListener( 'hashchange', mirror );
						mirror();
					} catch ( e ) {}
				} );
			}() );
			</script>
			<?php
		}

		/**
		 * Print the bare app document for the frame: no wp-admin around it, no
		 * other stylesheet, no other script.
		 *
		 * @return void
		 */
		public function maybe_render_embed() {
			if ( empty( $_GET['mcube_embed'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
				return;
			}

			if ( ! current_user_can( $this->capability() ) ) {
				status_header( 403 );
				exit;
			}

			nocache_headers();
			header( 'Content-Type: text/html; charset=utf-8' );
			header( 'X-Frame-Options: SAMEORIGIN' );

			$style  = MCUBE_CMMS_URL . 'admin/css/mcube.css?ver=' . MCUBE_CMMS_VERSION;
			$script = MCUBE_CMMS_URL . 'admin/js/mcube.js?ver=' . MCUBE_CMMS_VERSION;
			?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?php echo esc_html( get_bloginfo( 'name' ) ); ?> &mdash; M-CUBE CMMS</title>
<link rel="stylesheet" href="<?php echo esc_url( $style ); ?>">
<style>html,body{height:100%;margin:0;overflow:hidden}#mcube-app{height:100vh;overflow:hidden}</style>
</head>
<body>
<?php $this->app_markup( 'mcube-app-embed' ); ?>
<script src="<?php echo esc_url( $script ); ?>"></script>
<script>
/* keep the parent's address bar on the same hash route */
( function () {
	if ( window.parent === window ) { return; }
	function sync() {
		try {
			parent.history.replaceState( null, '',
				parent.location.pathname + parent.location.search + window.location.hash );
		} catch ( e ) {}
	}
	window.addEventListener( 'hashchange', sync );
	sync();
}() );
</script>
</body>
</html>
			<?php
			exit;
		}

		/**
		 * [mcube_cmms] shortcode.
		 *
		 * @param array|string $atts Shortcode attributes.
		 * @return string
		 */
		public function render_shortcode( $atts = array() ) {
			$atts = shortcode_atts(
				array(
					'height' => '',
				),
				is_array( $atts ) ? $atts : array(),
				'mcube_cmms'
			);

			$this->enqueue( 'front' );

			ob_start();
			if ( '' !== $atts['height'] ) {
				$height = preg_replace( '/[^0-9a-z.%]/i', '', (string) $atts['height'] );
				echo '<style>#mcube-app.mcube-app-inline{height:' . esc_attr( $height ) . '}</style>';
			}
			$this->app_markup( 'mcube-app-inline' );
			return ob_get_clean();
		}

		/**
		 * Activation.
		 *
		 * @return void
		 */
		public static function activate() {
			update_option( 'mcube_cmms_version', MCUBE_CMMS_VERSION );
		}

		/**
		 * Deactivation.
		 *
		 * @return void
		 */
		public static function deactivate() {
			// The app keeps no database tables, so there is nothing to tear down.
		}
	}
}
