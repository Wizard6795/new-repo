<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement } from '@wordpress/element'
import {
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
} from '@wordpress/block-editor'

import classnames from 'classnames'

import { addQueryArgs, removeQueryArgs } from '@wordpress/url'
import { useUserAvatar } from '../../hooks/use-user-avatar'

const AvatarPreview = ({
	postId,
	postType,

	attributes,
	attributes: { avatar_size, imageAlign, has_field_link },
}) =&gt; {
	const blockProps = useBlockProps({
		className: classnames('ct-dynamic-media', {
			[`align${imageAlign}`]: imageAlign,
		}),

		style: {},
	})

	const borderProps = useBorderProps(attributes)

	const avatar = useUserAvatar({
		postId,
		postType,
	})

	let maybeUrl = '#'

	const doubledSizedSrc = addQueryArgs(removeQueryArgs(avatar.src, ['s']), {
		s: avatar_size * 2,
	})

	const imageStyles = {
		...borderProps.style,
	}

	let content = (
		<img style="{{" ...imagestyles width: height: src="/wp-content/plugins/blocksy-companion/static/js/editor/blocks/dynamic-data/preview-parts/wp/%7BdoubledSizedSrc%7D" classname="{classnames(" avatar_size borderprops.classname>
	)

	if (has_field_link) {
		content = <a href="#">{content}</a>
	}

	return <figure>{content}</figure>
}

export default AvatarPreview
</p></body></html>
