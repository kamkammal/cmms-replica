<?php
/**
 * Plugin Name:       M-CUBE CMMS
 * Plugin URI:        https://m-cube.com.my/
 * Description:       The interactive M-CUBE CMMS app — Dashboard, Preventive, Corrective, Assets, SCM / Project, WIR, WCR, Administration, Settings and Admin Access — served as a full-screen WordPress screen and through the [mcube_cmms] shortcode.
 * Version:           1.51.0
 * Requires at least: 5.8
 * Requires PHP:      7.4
 * Author:            M-CUBE Engineering
 * Author URI:        https://m-cube.com.my/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       mcube-cmms
 * Domain Path:       /languages
 *
 * @package M-CUBE CMMS
 */

defined( 'ABSPATH' ) || exit;

define( 'MCUBE_CMMS_VERSION', '1.51.0' );
define( 'MCUBE_CMMS_FILE', __FILE__ );
define( 'MCUBE_CMMS_DIR', plugin_dir_path( __FILE__ ) );

if ( ! defined( 'MCUBE_CMMS_URL' ) ) {
	define( 'MCUBE_CMMS_URL', plugin_dir_url( __FILE__ ) );
}

require_once MCUBE_CMMS_DIR . 'includes/class-mcube-cmms.php';

/**
 * Boot the plugin.
 *
 * @return MCUBE_CMMS
 */
function mcube_cmms() {
	return MCUBE_CMMS::instance();
}
mcube_cmms();

register_activation_hook( __FILE__, array( 'MCUBE_CMMS', 'activate' ) );
register_deactivation_hook( __FILE__, array( 'MCUBE_CMMS', 'deactivate' ) );
