<?php
/**
 * Plugin Name: White Cubes Headless Fields & Revalidation
 * Description: Registers bilingual EN/AR WPGraphQL fields, admin meta boxes, and on-demand Next.js revalidation for WhiteCubesVA.ae.
 * Version: 2.0.0
 * Author: White Cubes Valuation & Advisory
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Field registry:
 * [ graphqlFieldName, metaKey, type ('string'|'integer'), label, rows (0=input, >0=textarea), section ]
 */
function wc_headless_field_definitions(): array {
	return array(
		// --- Hero & Home ---
		array( 'wcHeroEyebrowEn', 'wc_hero_eyebrow_en', 'string', 'Hero / Page Eyebrow (EN)', 0, 'hero' ),
		array( 'wcHeroEyebrowAr', 'wc_hero_eyebrow_ar', 'string', 'Hero / Page Eyebrow (AR)', 0, 'hero' ),
		array( 'wcHeroTitleEn', 'wc_hero_title_en', 'string', 'Hero / Page Title Override (EN)', 0, 'hero' ),
		array( 'wcHeroTitleAr', 'wc_hero_title_ar', 'string', 'Hero / Page Title Override (AR)', 0, 'hero' ),
		array( 'wcHeroSubtitleEn', 'wc_hero_subtitle_en', 'string', 'Hero Subtitle / Page Lead (EN)', 3, 'hero' ),
		array( 'wcHeroSubtitleAr', 'wc_hero_subtitle_ar', 'string', 'Hero Subtitle / Page Lead (AR)', 3, 'hero' ),
		array( 'wcHeroSlidesEn', 'wc_hero_slides_en', 'string', 'Home Hero Slides EN (1 per line: Tag :: Title :: Subtitle :: service-slug :: /images/hero-residential.jpg)', 4, 'hero' ),
		array( 'wcHeroSlidesAr', 'wc_hero_slides_ar', 'string', 'Home Hero Slides AR (1 per line: Tag :: Title :: Subtitle :: service-slug :: /images/hero-residential.jpg)', 4, 'hero' ),

		// --- 4 Advisory Pillars / Bento Section (Home) ---
		array( 'wcPillarsHeadingEn', 'wc_pillars_heading_en', 'string', 'Bento Section Heading EN (Eyebrow :: Heading)', 0, 'pillars' ),
		array( 'wcPillarsHeadingAr', 'wc_pillars_heading_ar', 'string', 'Bento Section Heading AR (Eyebrow :: Heading)', 0, 'pillars' ),
		array( 'wcPillarsEn', 'wc_pillars_en', 'string', '4 Advisory Pillars EN (1 per line: Badge :: Title :: Description)', 5, 'pillars' ),
		array( 'wcPillarsAr', 'wc_pillars_ar', 'string', '4 Advisory Pillars AR (1 per line: Badge :: Title :: Description)', 5, 'pillars' ),

		// --- Contact & Footer Settings (Set on Home or Contact page) ---
		array( 'wcPhoneDisplay', 'wc_phone_display', 'string', 'Phone Display (e.g. +971 54 299 2261)', 0, 'contact' ),
		array( 'wcWhatsappNumber', 'wc_whatsapp_number', 'string', 'WhatsApp Digits (e.g. 971542992261)', 0, 'contact' ),
		array( 'wcEmailAddress', 'wc_email_address', 'string', 'Email Address', 0, 'contact' ),
		array( 'wcOfficeAddressEn', 'wc_office_address_en', 'string', 'Dubai Office Address (EN)', 2, 'contact' ),
		array( 'wcOfficeAddressAr', 'wc_office_address_ar', 'string', 'Dubai Office Address (AR)', 2, 'contact' ),
		array( 'wcAbuDhabiAddressEn', 'wc_abu_dhabi_address_en', 'string', 'Abu Dhabi Office Address (EN)', 2, 'contact' ),
		array( 'wcAbuDhabiAddressAr', 'wc_abu_dhabi_address_ar', 'string', 'Abu Dhabi Office Address (AR)', 2, 'contact' ),
		array( 'wcFooterCtaEyebrowEn', 'wc_footer_cta_eyebrow_en', 'string', 'Footer CTA Eyebrow (EN)', 0, 'contact' ),
		array( 'wcFooterCtaEyebrowAr', 'wc_footer_cta_eyebrow_ar', 'string', 'Footer CTA Eyebrow (AR)', 0, 'contact' ),
		array( 'wcFooterCtaTitleEn', 'wc_footer_cta_title_en', 'string', 'Footer CTA Headline (EN)', 2, 'contact' ),
		array( 'wcFooterCtaTitleAr', 'wc_footer_cta_title_ar', 'string', 'Footer CTA Headline (AR)', 2, 'contact' ),
		array( 'wcFooterSummaryEn', 'wc_footer_summary_en', 'string', 'Footer Studio Summary (EN)', 3, 'contact' ),
		array( 'wcFooterSummaryAr', 'wc_footer_summary_ar', 'string', 'Footer Studio Summary (AR)', 3, 'contact' ),

		// --- Bilingual Body & Accreditations (Inner Pages) ---
		array( 'wcBodyAr', 'wc_body_ar', 'string', 'Arabic Page Body Copy (separate paragraphs with blank lines)', 6, 'pages' ),
		array( 'wcAccreditationsEn', 'wc_accreditations_en', 'string', 'Accreditations List EN (1 per line: CODE :: Title :: Description)', 5, 'pages' ),
		array( 'wcAccreditationsAr', 'wc_accreditations_ar', 'string', 'Accreditations List AR (1 per line: CODE :: Title :: Description)', 5, 'pages' ),

		// --- Service Pages ---
		array( 'wcServiceOrder', 'wc_service_order', 'integer', 'Service Sort Order (1, 2, 3...)', 0, 'service' ),
		array( 'wcServiceShortLabelEn', 'wc_service_short_label_en', 'string', 'Service Short Tab Label (EN)', 0, 'service' ),
		array( 'wcServiceShortLabelAr', 'wc_service_short_label_ar', 'string', 'Service Short Tab Label (AR)', 0, 'service' ),
		array( 'wcServiceSummaryEn', 'wc_service_summary_en', 'string', 'Service Summary (EN)', 3, 'service' ),
		array( 'wcServiceSummaryAr', 'wc_service_summary_ar', 'string', 'Service Summary (AR)', 3, 'service' ),
		array( 'wcServiceDeliverablesEn', 'wc_service_deliverables_en', 'string', 'Service Deliverables EN (1 per line)', 4, 'service' ),
		array( 'wcServiceDeliverablesAr', 'wc_service_deliverables_ar', 'string', 'Service Deliverables AR (1 per line)', 4, 'service' ),
		array( 'wcServiceUseCasesEn', 'wc_service_use_cases_en', 'string', 'Typical Use Cases EN (1 per line)', 4, 'service' ),
		array( 'wcServiceUseCasesAr', 'wc_service_use_cases_ar', 'string', 'Typical Use Cases AR (1 per line)', 4, 'service' ),
		array( 'wcServiceDocsEn', 'wc_service_docs_en', 'string', 'Required Documents Checklist EN (1 per line)', 4, 'service' ),
		array( 'wcServiceDocsAr', 'wc_service_docs_ar', 'string', 'Required Documents Checklist AR (1 per line)', 4, 'service' ),
		array( 'wcServiceStandards', 'wc_service_standards', 'string', 'Standards Badges (comma-separated, e.g. DLD, ADREC, IFRS)', 0, 'service' ),
		array( 'wcServiceDrawerPurpose', 'wc_service_drawer_purpose', 'string', 'Booking Drawer Default Purpose (e.g. Real Estate Valuation)', 0, 'service' ),
	);
}

/**
 * Resolve stored meta value across possible key conventions (with/without leading underscore or camelCase).
 */
function wc_get_meta_compat( int $post_id, string $meta_key, string $graphql_name ) {
	$candidates = array( $meta_key, '_' . $meta_key, $graphql_name );
	foreach ( $candidates as $key ) {
		$val = get_post_meta( $post_id, $key, true );
		if ( '' !== $val && null !== $val ) {
			return $val;
		}
	}
	return null;
}

/**
 * Enable excerpt support on Pages and register post meta for REST / Gutenberg.
 */
add_action( 'init', function () {
	add_post_type_support( 'page', 'excerpt' );

	foreach ( wc_headless_field_definitions() as $field ) {
		list( , $meta_key, $type ) = $field;
		register_post_meta(
			'page',
			$meta_key,
			array(
				'show_in_rest'      => true,
				'single'            => true,
				'type'              => $type,
				'sanitize_callback' => 'integer' === $type ? 'absint' : 'sanitize_textarea_field',
				'auth_callback'     => function () {
					return current_user_can( 'edit_pages' );
				},
			)
		);
	}
} );

/**
 * Expose all White Cubes fields on the WPGraphQL `Page` type.
 */
add_action( 'graphql_register_types', function () {
	if ( ! function_exists( 'register_graphql_field' ) ) {
		return;
	}

	foreach ( wc_headless_field_definitions() as $field ) {
		list( $graphql_name, $meta_key, $type, $description ) = $field;
		$graphql_type = 'integer' === $type ? 'Int' : 'String';

		register_graphql_field(
			'Page',
			$graphql_name,
			array(
				'type'        => $graphql_type,
				'description' => $description,
				'resolve'     => function ( $post ) use ( $meta_key, $graphql_name, $type ) {
					$post_id = isset( $post->databaseId ) ? (int) $post->databaseId : (int) $post->ID;
					$value   = wc_get_meta_compat( $post_id, $meta_key, $graphql_name );
					if ( null === $value || '' === $value ) {
						return null;
					}
					return 'integer' === $type ? (int) $value : (string) $value;
				},
			)
		);
	}
} );

/**
 * Add an organized Meta Box on WordPress Pages for editing EN/AR fields.
 */
add_action( 'add_meta_boxes', function () {
	add_meta_box(
		'wc_headless_fields_box',
		'White Cubes Headless Fields (EN / AR)',
		'wc_render_headless_meta_box',
		'page',
		'normal',
		'high'
	);
} );

function wc_render_headless_meta_box( WP_Post $post ) {
	wp_nonce_field( 'wc_save_headless_fields', 'wc_headless_nonce' );

	$section_labels = array(
		'hero'    => 'Hero & Page Header',
		'pillars' => 'Home Bento Pillars (4 Cards)',
		'contact' => 'Global Contact & Footer Settings (Home / Contact)',
		'pages'   => 'Inner Page Arabic Content & Accreditations',
		'service' => 'Service Page Fields (Only for Service Pages)',
	);

	$grouped = array();
	foreach ( wc_headless_field_definitions() as $field ) {
		$grouped[ $field[5] ][] = $field;
	}

	echo '<div style="display:grid;gap:18px;">';
	foreach ( $section_labels as $section_key => $section_title ) {
		if ( empty( $grouped[ $section_key ] ) ) {
			continue;
		}
		echo '<div style="border:1px solid #e2e8f0;padding:14px;border-radius:6px;background:#f8fafc;">';
		echo '<h3 style="margin:0 0 12px;font-size:14px;color:#13285B;">' . esc_html( $section_title ) . '</h3>';
		echo '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">';

		foreach ( $grouped[ $section_key ] as $field ) {
			list( $graphql_name, $meta_key, $type, $label, $rows ) = $field;
			$val   = wc_get_meta_compat( $post->ID, $meta_key, $graphql_name );
			$is_ar = false !== strpos( $graphql_name, 'Ar' );
			$dir   = $is_ar ? 'rtl' : 'ltr';

			echo '<div style="' . ( $rows > 0 ? 'grid-column:span 1;' : '' ) . '">';
			echo '<label for="' . esc_attr( $meta_key ) . '" style="display:block;font-weight:600;font-size:12px;margin-bottom:4px;color:#1e293b;">' . esc_html( $label ) . '</label>';
			if ( $rows > 0 ) {
				echo '<textarea id="' . esc_attr( $meta_key ) . '" name="' . esc_attr( $meta_key ) . '" rows="' . (int) $rows . '" dir="' . esc_attr( $dir ) . '" style="width:100%;padding:6px 8px;border:1px solid #cbd5e1;border-radius:4px;">' . esc_textarea( (string) ( $val ?? '' ) ) . '</textarea>';
			} else {
				$input_type = 'integer' === $type ? 'number' : 'text';
				echo '<input type="' . esc_attr( $input_type ) . '" id="' . esc_attr( $meta_key ) . '" name="' . esc_attr( $meta_key ) . '" value="' . esc_attr( (string) ( $val ?? '' ) ) . '" dir="' . esc_attr( $dir ) . '" style="width:100%;padding:6px 8px;border:1px solid #cbd5e1;border-radius:4px;" />';
			}
			echo '</div>';
		}

		echo '</div></div>';
	}
	echo '</div>';
}

add_action( 'save_post_page', function ( int $post_id ) {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( wp_is_post_revision( $post_id ) ) {
		return;
	}
	if ( ! isset( $_POST['wc_headless_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['wc_headless_nonce'] ) ), 'wc_save_headless_fields' ) ) {
		return;
	}
	if ( ! current_user_can( 'edit_page', $post_id ) ) {
		return;
	}

	foreach ( wc_headless_field_definitions() as $field ) {
		list( $graphql_name, $meta_key, $type ) = $field;
		if ( ! isset( $_POST[ $meta_key ] ) ) {
			continue;
		}
		$raw = wp_unslash( $_POST[ $meta_key ] );
		// Clean up legacy prefixed or camelCase meta keys so stale values never shadow updates.
		delete_post_meta( $post_id, '_' . $meta_key );
		delete_post_meta( $post_id, $graphql_name );

		if ( '' === trim( (string) $raw ) ) {
			delete_post_meta( $post_id, $meta_key );
			continue;
		}
		$sanitized = 'integer' === $type ? absint( $raw ) : sanitize_textarea_field( (string) $raw );
		update_post_meta( $post_id, $meta_key, $sanitized );
	}
}, 10 );

/**
 * Queue a single on-demand Next.js revalidation request at shutdown after all post meta updates commit.
 * Configure WC_REVALIDATE_URL and WC_REVALIDATE_SECRET in wp-config.php:
 *   define( 'WC_REVALIDATE_URL', 'https://whitecubesva.ae/api/revalidate' );
 *   define( 'WC_REVALIDATE_SECRET', 'your-secret-here' );
 */
function wc_queue_nextjs_revalidation( int $post_id ): void {
	static $queued = array();
	if ( isset( $queued[ $post_id ] ) ) {
		return;
	}

	$post = get_post( $post_id );
	if ( ! $post || 'page' !== $post->post_type || 'publish' !== $post->post_status ) {
		return;
	}
	if ( wp_is_post_revision( $post_id ) || wp_is_post_autosave( $post_id ) ) {
		return;
	}

	$queued[ $post_id ] = $post->post_name;

	if ( 1 === count( $queued ) ) {
		add_action( 'shutdown', function () use ( &$queued ) {
			$revalidate_url = defined( 'WC_REVALIDATE_URL' )
				? WC_REVALIDATE_URL
				: ( getenv( 'WC_REVALIDATE_URL' ) ?: 'https://whitecubesva.ae/api/revalidate' );
			$secret = defined( 'WC_REVALIDATE_SECRET' )
				? WC_REVALIDATE_SECRET
				: ( getenv( 'WC_REVALIDATE_SECRET' ) ?: '' );

			if ( empty( $secret ) ) {
				return;
			}

			foreach ( $queued as $slug ) {
				wp_remote_post(
					$revalidate_url,
					array(
						'timeout'  => 3,
						'blocking' => false,
						'headers'  => array(
							'Content-Type'        => 'application/json',
							'x-revalidate-secret' => $secret,
						),
						'body'     => wp_json_encode(
							array(
								'tag'  => 'cms',
								'slug' => $slug,
							)
						),
					)
				);
			}
		} );
	}
}

add_action( 'save_post_page', function ( int $post_id ) {
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	wc_queue_nextjs_revalidation( $post_id );
}, 20 );

add_action( 'updated_post_meta', function ( $meta_id, int $post_id, string $meta_key ) {
	if ( 0 === strpos( $meta_key, 'wc_' ) || 0 === strpos( $meta_key, '_wc_' ) || 0 === strpos( $meta_key, 'wcHero' ) ) {
		wc_queue_nextjs_revalidation( $post_id );
	}
}, 10, 3 );

add_action( 'added_post_meta', function ( $meta_id, int $post_id, string $meta_key ) {
	if ( 0 === strpos( $meta_key, 'wc_' ) || 0 === strpos( $meta_key, '_wc_' ) || 0 === strpos( $meta_key, 'wcHero' ) ) {
		wc_queue_nextjs_revalidation( $post_id );
	}
}, 10, 3 );

add_action( 'deleted_post_meta', function ( $meta_ids, int $post_id, string $meta_key ) {
	if ( 0 === strpos( $meta_key, 'wc_' ) || 0 === strpos( $meta_key, '_wc_' ) || 0 === strpos( $meta_key, 'wcHero' ) ) {
		wc_queue_nextjs_revalidation( $post_id );
	}
}, 10, 3 );
