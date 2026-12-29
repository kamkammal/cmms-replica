<?php
/**
 * Uninstall M-CUBE CMMS.
 *
 * The plugin stores a single option and no content, so cleanup is one delete.
 *
 * @package M-CUBE CMMS
 */

defined( 'WP_UNINSTALL_PLUGIN' ) || exit;

delete_option( 'mcube_cmms_version' );
