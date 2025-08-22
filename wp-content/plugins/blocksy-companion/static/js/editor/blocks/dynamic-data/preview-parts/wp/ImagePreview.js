<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement } from '@wordpress/element'
import {
	useBlockProps,
	useInnerBlocksProps,
	__experimentalUseBorderProps as useBorderProps,
	useSettings,
	getGradientValueBySlug,
	__experimentalGetGradientClass,
} from '@wordpress/block-editor'

import classnames from 'classnames'
import CoverPreview from './CoverPreview'
import { getPositionClassName } from '../../utils'

import { useBlockSupportsCustom } from '../../hooks/use-block-supports-custom'

const VideoIndicator = () =&gt; (
	<span classname="ct-video-indicator">
		<svg width="40" height="40" viewbox="0 0 40 40" fill="#fff">
			<path classname="ct-play-path" d="M20,0C8.9,0,0,8.9,0,20s8.9,20,20,20s20-9,20-20S31,0,20,0z M16,29V11l12,9L16,29z"></path>
		</svg>
	</span>
)

const ImagePreview = ({
	media,
	url,
	postId,

	attributes,
	attributes: {
		aspectRatio,
		imageFit,
		width,
		height,
		imageAlign,
		// has_field_link,
		image_hover_effect,
		videoThumbnail,
		minimumHeight,
		contentPosition,

		// cover
		viewType,
		hasParallax,

		gradient,
		customGradient,
	},
}) =&gt; {
	const borderProps = useBorderProps(attributes)

	const [gradients] = useSettings('color.gradients', 'color.customGradient')
	const gradientValue =
		customGradient || getGradientValueBySlug(gradients, gradient)

	const gradientClass = __experimentalGetGradientClass(gradient)

	const blockProps = useBlockProps({
		className: classnames('ct-dynamic-media', {
			[`align${imageAlign}`]: imageAlign,
			'wp-block-cover': viewType === 'cover',
			'has-parallax': viewType === 'cover' &amp;&amp; hasParallax,
			[getPositionClassName(contentPosition)]:
				viewType === 'cover' &amp;&amp; contentPosition,
			'has-custom-content-position':
				viewType === 'cover' &amp;&amp; contentPosition,
		}),

		style: {
			width,
			height,
		},
	})

	const uniqueClass = blockProps.className
		.split(' ')
		.find((c) =&gt; c.startsWith('wp-elements-'))

	const previewData = useBlockSupportsCustom({
		fieldType: 'image',
		attributes,
		uniqueClass,
	})

	const imageStyles = {
		height: aspectRatio ? '100%' : height,
		width: !!aspectRatio &amp;&amp; '100%',
		objectFit: imageFit,
		aspectRatio,
	}
	const {
		allowCustomContentAndWideSize: isBoxedLayout,
		contentSize,
		wideSize,
	} = attributes

	const innerBlocksProps = useInnerBlocksProps(
		{
			className: classnames('wp-block-cover__inner-container', {
				'is-layout-constrained': isBoxedLayout,
				'wp-block-cover-is-layout-constrained': isBoxedLayout,

				'is-layout-flow': !isBoxedLayout,
				'wp-block-cover-is-layout-flow': !isBoxedLayout,
			}),
		},
		{
			template: [
				[
					'core/paragraph',
					{
						align: 'center',
						placeholder: 'Add text&hellip;',
					},
				],
			],
			templateInsertUpdatesSelection: false,
		}
	)

	const hasInnerContent =
		(media?.has_video &amp;&amp; videoThumbnail === 'yes') ||
		image_hover_effect !== 'none'

	if (viewType === 'cover') {
		return (
			</p><div style="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/{{" ... aspectratio : minheight: minimumheight undefined classname="{classnames(" blockprops.classname borderprops.classname previewdata.classname>
				<style>
					{`
							${
								contentSize
									? `#${blockProps.id} > .wp-block-cover__inner-container > :where(:not(.alignleft):not(.alignright):not(.alignfull)) {
										max-width: ${contentSize};
									}`
									: ''
							}

							${
								wideSize
									? `#${blockProps.id} > .wp-block-cover__inner-container > .alignwide {
											max-width: ${wideSize};
										}`
									: ''
							}
						`}

					{previewData.css}
				</style>

				<coverpreview attributes="{attributes}" url="{url}"></coverpreview>
				<span aria-hidden="true" classname="{classnames('wp-block-cover__background'," style="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/{{" background: gradientvalue></span>

				<div></div>
			</div>
		)
	}

	let content = (
		<img classname="{!hasInnerContent" borderprops.classname : style="{{" ... borderprops.style ...imagestyles src="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/%7Burl%7D" loading="lazy">
	)

	if (!url || !postId) {
		content = (
			<div classname="{classnames('ct-dynamic-data-placeholder'," style="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/{{" ... borderprops.style : ...imagestyles>
				<svg fill="none" xmlns="http://www.w3.org/2000/svg" viewbox="0 0 60 60" preserveaspectratio="none" classname="ct-dynamic-data-placeholder-illustration" aria-hidden="true" focusable="false">
					<path vectoreffect="non-scaling-stroke" d="M60 60 0 0"></path>
				</svg>
			</div>
		)
	}

	if (hasInnerContent) {
		content = (
			<span data-hover="{image_hover_effect}" classname="{`ct-dynamic-media-inner" style="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/{{" ...borderprops.style>
				{content}

				{media?.has_video &amp;&amp; videoThumbnail === 'yes' ? (
					<videoindicator></videoindicator>
				) : null}
			</span>
		)
	}

	return (
		<figure>
			{content}

			{media?.has_video &amp;&amp; videoThumbnail === 'yes' ? (
				<videoindicator></videoindicator>
			) : null}
		</figure>
	)
}

export default ImagePreview
</body></html>
