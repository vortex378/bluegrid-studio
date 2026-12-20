<?php
/**
 * Plugin Name: ALTUS new website
 * Description: Serves the new ALTUS pages stored in wp-content/altus-site (each file starts with a PHP guard, so it cannot be opened directly). WordPress keeps the forms, scanner, chat, CRM, emails and tracking. ALTUS_SITE_MODE: 'off' (old site), 'preview' (new site only for visitors who opened /?altus_site_preview=1), 'on' (new site for everyone). Rollback: set the mode to 'off' or delete this file.
 * Version: 1.1.0
 */
defined( 'ABSPATH' ) || exit;

if ( ! defined( 'ALTUS_SITE_MODE' ) ) {
	define( 'ALTUS_SITE_MODE', 'on' );
}
define( 'ALTUS_SITE_DIR', WP_CONTENT_DIR . '/altus-site' );

function altus_site_read( $file ) {
	$full = ALTUS_SITE_DIR . '/' . $file . '.php';
	if ( ! is_readable( $full ) ) return '';
	return (string) preg_replace( '#^<\?php[^\n]*\?>\n#', '', (string) file_get_contents( $full ), 1 );
}

/* The request path, read before other plugins can rewrite it. */
$GLOBALS['altus_site_path'] = (function () {
	$uri  = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
	$path = (string) parse_url( $uri, PHP_URL_PATH );
	return '' === $path ? '/' : rawurldecode( $path );
})();

function altus_site_redirects() {
	$map = array(
		'/digital-marketing' => '/marketing', '/web-development' => '/marketing', '/seo' => '/marketing',
		'/service/digital-marketing' => '/marketing', '/service/web-e-commerce' => '/marketing', '/service/seo-growth' => '/marketing',
		'/it-solutions' => '/teknologji', '/cybersecurity' => '/teknologji', '/ai-automation' => '/teknologji',
		'/travel-tourism-marketing' => '/travel', '/hotel-resort-marketing' => '/travel', '/destination-marketing' => '/travel',
		'/tour-operator-marketing' => '/travel', '/plan-my-trip' => '/travel', '/service/travel-media' => '/travel',
		'/media/travel-media-network' => '/travel', '/media/advertise' => '/travel', '/media/request-media-kit' => '/travel',
		'/industries/hospitality' => '/travel', '/industries/travel-tourism' => '/travel',
		'/industry/hospitality' => '/travel', '/industry/travel-tourism' => '/travel',
		'/industries' => '/rreth#industrite', '/services' => '/', '/pricing' => '/paketat', '/about' => '/rreth',
		'/contact' => '/kontakt', '/legal' => '/legal/privacy-policy',
	);
	foreach ( $map as $from => $to ) {
		$map[ '/en' . $from ] = '/' === $to ? '/en' : '/en' . $to;
	}
	return $map;
}

/* Tracking and verification markup that WordPress and its plugins print, without the old theme. */
function altus_site_keep( $html, $where ) {
	$keep = array();
	if ( 'foot' === $where && preg_match( '#<section[^>]*id="altus-privacy-panel".*?</section>#is', $html, $m ) ) {
		$keep[] = $m[0];
	}
	preg_match_all( '#<script\b[^>]*>.*?</script>|<noscript\b[^>]*>.*?</noscript>|<link\b[^>]*>|<meta\b[^>]*>#is', $html, $all );
	foreach ( $all[0] as $tag ) {
		$open = strtok( $tag, '>' );
		if ( preg_match( '#^<meta#i', $tag ) ) {
			if ( preg_match( '#name="(google-site-verification|msvalidate\.01|yandex-verification|facebook-domain-verification|p:domain_verify)"#i', $tag ) ) $keep[] = $tag;
			continue;
		}
		if ( preg_match( '#^<link#i', $tag ) ) {
			if ( preg_match( '#id=[\'"]altus-consent-css[\'"]#i', $tag ) ) $keep[] = $tag;
			continue;
		}
		if ( preg_match( '#^<noscript#i', $tag ) ) {
			if ( false !== stripos( $tag, 'googletagmanager.com' ) ) $keep[] = $tag;
			continue;
		}
		if ( preg_match( '#id=[\'"](altus-consent-default|altus-gtm|altus-consent-js|altus-consent-js-extra|altus-attribution-js|altus-attribution-js-extra|altus-google-ads-js|altus-google-ads-js-extra|google_gtagjs-js|google_gtagjs-js-after|google_gtagjs-js-consent-mode[a-z0-9-]*)[\'"]#i', $open )
			|| preg_match( '#(googletagmanager\.com/gtag/js|tracker\.metricool\.com|beTracker)#i', $tag ) ) {
			$keep[] = $tag;
		}
	}
	return implode( "\n", array_unique( $keep ) );
}

/* Plain Location header: other plugins' redirect filters must not rewrite these addresses. */
function altus_site_go( $to, $code ) {
	header( 'Location: ' . $to, true, $code );
	header( 'Cache-Control: no-cache' );
	exit;
}

function altus_site_capture( $cb ) {
	ob_start();
	try { call_user_func( $cb ); } catch ( \Throwable $e ) {}
	return (string) ob_get_clean();
}

/* The tracking markup changes rarely, so it is kept for an hour. With it, most pages are sent before the other plugins load. */
function altus_site_cache_file() {
	return ALTUS_SITE_DIR . '/_snippets.php';
}
function altus_site_cache_get() {
	$f = altus_site_cache_file();
	if ( ! is_readable( $f ) || time() - (int) filemtime( $f ) > HOUR_IN_SECONDS ) return null;
	$data = json_decode( (string) preg_replace( '#^<\?php[^\n]*\?>\n#', '', (string) file_get_contents( $f ), 1 ), true );
	return is_array( $data ) && isset( $data['head'], $data['body'], $data['foot'] ) ? $data : null;
}
function altus_site_cache_put( $data ) {
	$f = altus_site_cache_file();
	if ( is_readable( $f ) && time() - (int) filemtime( $f ) < 600 ) return;
	$tmp = $f . '.' . getmypid() . '.tmp';
	if ( false !== @file_put_contents( $tmp, "<?php http_response_code(404); exit; ?>\n" . wp_json_encode( $data ) ) ) @rename( $tmp, $f );
}

function altus_site_en_panel( $html ) {
	$t = array(
		'Cookies, sipas zgjedhjes suaj' => 'Cookies, your choice',
		'Cookies të nevojshme mundësojnë funksionimin dhe sigurinë e faqes. Me “Prano të gjitha” lejoni edhe analizën e vizitave, matjen e reklamave dhe përdorimin e të dhënave për reklamim të personalizuar nga Google.' => 'Necessary cookies keep the website working and secure. With “Accept all” you also allow visit analytics, ad measurement and the use of data for personalised advertising by Google.',
		'“Prano të nevojshmet” dhe “Refuzo” çaktivizojnë cookies opsionale. Zgjedhja juaj ruhet për 90 ditë dhe mund të ndryshohet nga lidhja “Cookies” në fund të faqes. Kjo nuk ju regjistron në email marketing.' => '“Accept necessary” and “Reject” turn optional cookies off. Your choice is kept for 90 days and can be changed from the “Cookies” link at the bottom of the page. This does not sign you up for email marketing.',
		'Edhe kur refuzoni cookies opsionale, Google merr sinjale të kufizuara pa cookies për matjen e kërkesave të dërguara. Emri, emaili dhe telefoni i formularit nuk përfshihen në këto sinjale.' => 'Even when you reject optional cookies, Google receives limited cookieless signals to measure submitted requests. The name, email and phone from the form are not included in these signals.',
		'Politika e Privatësisë' => 'Privacy Policy', 'Politika e Cookies' => 'Cookie Policy',
		'Prano të gjitha' => 'Accept all', 'Prano të nevojshmet' => 'Accept necessary', 'Refuzo' => 'Reject',
		'Zgjedhja u zbatua për këtë faqe, por shfletuesi nuk lejoi ruajtjen e saj.' => 'Your choice applies to this page, but the browser did not allow saving it.',
	);
	return strtr( $html, $t );
}

function altus_site_on() {
	if ( 'on' === ALTUS_SITE_MODE ) return true;
	return 'preview' === ALTUS_SITE_MODE && ! empty( $_COOKIE['altus_site_preview'] );
}

function altus_site_handle( $early ) {
	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( (string) $_SERVER['REQUEST_METHOD'] ) : 'GET';
	if ( 'off' === ALTUS_SITE_MODE || is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) || ! in_array( $method, array( 'GET', 'HEAD' ), true ) ) return;
	$logged_in = false;
	foreach ( array_keys( $_COOKIE ) as $c ) {
		if ( 0 === strpos( (string) $c, 'wordpress_logged_in_' ) ) $logged_in = true;
	}
	$path = $GLOBALS['altus_site_path'];
	$qs   = isset( $_SERVER['QUERY_STRING'] ) ? (string) $_SERVER['QUERY_STRING'] : '';

	// preview switch: /?altus_site_preview=1 (on) or =0 (off), for this browser only
	if ( 'preview' === ALTUS_SITE_MODE && isset( $_GET['altus_site_preview'] ) ) {
		$on = '1' === (string) $_GET['altus_site_preview'];
		setcookie( 'altus_site_preview', $on ? '1' : '', array( 'expires' => $on ? time() + 3 * DAY_IN_SECONDS : time() - 3600, 'path' => '/', 'secure' => is_ssl(), 'httponly' => true, 'samesite' => 'Lax' ) );
		altus_site_go( '/' === $path ? '/' : $path, 302 );
	}
	if ( ! altus_site_on() || ! is_dir( ALTUS_SITE_DIR ) ) return;

	// sitemaps
	if ( '/wp-sitemap.xml' === $path && '' !== ( $xml = altus_site_read( 'sitemap.xml' ) ) ) {
		while ( ob_get_level() > 0 ) @ob_end_clean();
		status_header( 200 );
		header_remove( 'Expires' );
		header( 'Content-Type: application/xml; charset=UTF-8' );
		header( 'X-Robots-Tag: noindex, follow' );
		header( 'Cache-Control: public, max-age=3600' );
		header( 'X-Altus-Site: 1' );
		if ( 'HEAD' !== $method ) echo $xml;
		exit;
	}
	if ( preg_match( '#^/wp-sitemap-[a-z0-9_-]+\.xml$#', $path ) ) {
		altus_site_go( '/wp-sitemap.xml', 301 );
	}

	// query keys that WordPress itself would use mean the request is not for these pages
	foreach ( array_keys( $_GET ) as $k ) {
		if ( ! preg_match( '/^(utm_[a-z]+|gclid|gbraid|wbraid|fbclid|msclkid|_ga|ref|paketa|package|url|altus_form|altus_lead_type|altus_receipt)$/', (string) $k ) ) return;
	}
	$suffix = '' === $qs ? '' : '?' . $qs;

	// old addresses
	$bare = '/' === $path ? '/' : rtrim( $path, '/' );
	if ( '/legal/terms' === $bare || '/en/legal/terms' === $bare ) {
		altus_site_go( ( 0 === strpos( $bare, '/en' ) ? '/en' : '' ) . '/legal/privacy-policy', 302 );
	}
	$red = altus_site_redirects();
	if ( isset( $red[ $bare ] ) ) {
		$to = explode( '#', $red[ $bare ], 2 );
		altus_site_go( $to[0] . $suffix . ( isset( $to[1] ) ? '#' . $to[1] : '' ), 301 );
	}
	if ( preg_match( '#^(/en)?/(industries|industry)/[a-z0-9-]+$#', $bare, $m ) ) {
		altus_site_go( ( empty( $m[1] ) ? '' : '/en' ) . '/rreth' . $suffix . '#industrite', 301 );
	}

	// the new pages
	if ( '/' === $bare ) $file = 'index.html';
	elseif ( '/en' === $bare ) $file = 'en/index.html';
	elseif ( preg_match( '#^/((?:en/)?(?:legal/)?[a-z0-9]+(?:-[a-z0-9]+)*)$#', $bare, $m ) && ! preg_match( '#(^|/)index$#', $m[1] ) ) $file = $m[1] . '.html';
	else return;
	$html = altus_site_read( $file );
	if ( '' === $html ) return;
	if ( $bare !== $path ) altus_site_go( $bare . $suffix, 301 );
	$en   = 0 === strpos( $bare, '/en' );
	$form = false !== strpos( $html, '{{ALTUS_NONCE}}' );
	if ( $early ) {
		// pages with the form need a fresh WordPress nonce; signed-in users get the full path
		if ( $form || $logged_in ) return;
		$snip = altus_site_cache_get();
		if ( ! $snip ) return;
		$head = $snip['head']; $body = $snip['body']; $foot = $snip['foot'];
	} else {
		$head = altus_site_keep( altus_site_capture( 'wp_head' ), 'head' );
		$body = altus_site_keep( altus_site_capture( function () { do_action( 'wp_body_open' ); } ), 'body' );
		$foot = altus_site_keep( altus_site_capture( 'wp_footer' ), 'foot' );
		if ( ! $logged_in && ! is_user_logged_in() ) altus_site_cache_put( array( 'head' => $head, 'body' => $body, 'foot' => $foot ) );
	}
	if ( $en ) $foot = altus_site_en_panel( $foot );
	$foot = preg_replace( '#(?:https?://[^/"\']+)?(?:/en)?/legal/(privacy-policy|cookie-policy)/?(?=["\'])#', ( $en ? '/en' : '' ) . '/legal/$1', $foot );
	$html = strtr( $html, array(
		'<!--altus:head-->' => $head,
		'<!--altus:body-->' => $body,
		'<!--altus:foot-->' => $foot,
		'{{ALTUS_NONCE}}'   => $form ? esc_attr( wp_create_nonce( 'altus_submit_lead' ) ) : '',
	) );

	while ( ob_get_level() > 0 ) @ob_end_clean();
	status_header( 200 );
	header_remove( 'Expires' );
	header_remove( 'Pragma' );
	header( 'Content-Type: text/html; charset=UTF-8' );
	header( 'Cache-Control: ' . ( $form || $logged_in ? 'private, no-store' : 'public, max-age=300' ) );
	header( 'X-Altus-Site: ' . ( $early ? 'fast' : 'full' ) );
	if ( 'HEAD' !== $method ) echo $html;
	exit;
}

add_action( 'muplugins_loaded', function () { altus_site_handle( true ); }, 0 );
add_action( 'wp', function () { altus_site_handle( false ); }, -10000 );
