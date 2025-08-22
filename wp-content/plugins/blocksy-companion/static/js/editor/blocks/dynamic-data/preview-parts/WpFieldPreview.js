<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import {
	Fragment,
	createElement,
	useEffect,
	useState,
	useRef,
} from '@wordpress/element'

import {
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
} from '@wordpress/block-editor'

import classnames from 'classnames'

import { __ } from 'ct-i18n'

import TitlePreview from './wp/TitlePreview'
import ExcerptPreview from './wp/ExcerptPreview'
import DatePreview from './wp/DatePreview'
import CommentsPreview from './wp/CommentsPreview'
import AuthorPreview from './wp/AuthorPreview'
import TaxonomyPreview from './wp/TaxonomyPreview'
import ImagePreview from './wp/ImagePreview'
import AvatarPreview from './wp/AvatarPreview'
import TermTextPreview from './wp/TermTextPreview'
import TermImagePreview from './wp/TermImagePreview'
import FeaturedImagePreview from './wp/FeaturedImagePreview'

import { useBlockSupportsCustom } from '../hooks/use-block-supports-custom'

import ContentWithBeforeAndAfter from '../components/ContentWithBeforeAndAfter'

const TextField = ({
	fieldDescriptor,
	fieldsDescriptor,

	attributes,
	attributes: { align, tagName: TagName, before, after, fallback },
	postId,
	postType,

	termId,
	taxonomy,
}) =&gt; {
	const [isLoading, setIsLoading] = useState(false)

	const ref = useRef(null)
	const shadowMutationRef = useRef(null)

	const blockProps = useBlockProps({
		className: classnames('ct-dynamic-data', {
			[`has-text-align-${align}`]: align,
		}),
		ref,
	})

	const uniqueClass = blockProps.className
		.split(' ')
		.find((c) =&gt; c.startsWith('wp-elements-'))

	const previewData = useBlockSupportsCustom({
		fieldType: 'text',
		attributes,
		uniqueClass,
	})

	const borderProps = useBorderProps(attributes)

	let Component = null

	if (fieldDescriptor.id === 'archive_title') {
		Component = () =&gt; __('Archive Title', 'blocksy-companion')
	}

	if (fieldDescriptor.id === 'archive_description') {
		Component = () =&gt; __('Archive Description', 'blocksy-companion')
	}

	if (
		fieldDescriptor.id === 'term_title' ||
		fieldDescriptor.id === 'term_description' ||
		fieldDescriptor.id === 'term_count'
	) {
		Component = TermTextPreview
	}

	if (fieldDescriptor.id === 'title') {
		Component = TitlePreview
	}

	if (fieldDescriptor.id === 'excerpt') {
		Component = ExcerptPreview
	}

	if (fieldDescriptor.id === 'date') {
		Component = DatePreview
	}

	if (fieldDescriptor.id === 'comments') {
		Component = CommentsPreview
	}

	if (fieldDescriptor.id === 'terms') {
		Component = TaxonomyPreview
	}

	if (fieldDescriptor.id === 'author') {
		Component = AuthorPreview
	}

	let css = ''

	if (fieldsDescriptor &amp;&amp; fieldsDescriptor.dynamic_styles) {
		css = fieldsDescriptor.dynamic_styles
	}

	if (previewData.css) {
		css += previewData.css
	}

	if (Component) {
		return (
			<fragment>
				<tagname style="{{" ... classname="{classnames(" blockprops.classname borderprops.classname previewdata.classname>
					{css &amp;&amp; <style>{css}</style>}

					<contentwithbeforeandafter before="{before}" after="{after}">
						<component attributes="{attributes}" postid="{postId}" posttype="{postType}" termid="{termId}" taxonomy="{taxonomy}" fallback="{fallback}" fieldsdescriptor="{fieldsDescriptor}"></component>
					</contentwithbeforeandafter>
				</tagname>
			</fragment>
		)
	}

	return null
}

const WpFieldPreview = (props) =&gt; {
	const { fieldDescriptor } = props

	if (fieldDescriptor.id === 'featured_image') {
		return <featuredimagepreview></featuredimagepreview>
	}

	if (fieldDescriptor.id === 'author_avatar') {
		return <avatarpreview></avatarpreview>
	}

	if (fieldDescriptor.id === 'term_image') {
		return <termimagepreview></termimagepreview>
	}

	if (fieldDescriptor.id === 'archive_image') {
		return <imagepreview></imagepreview>
	}

	return <textfield></textfield>
}

export default WpFieldPreview
</p></body></html>
