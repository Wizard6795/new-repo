<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement, useRef } from '@wordpress/element'
import { useSelect } from '@wordpress/data'
import {
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
} from '@wordpress/block-editor'
import { Spinner } from '@wordpress/components'

import classnames from 'classnames'

import ExcerptPreview from './wp/ExcerptPreview'
import DatePreview from './wp/DatePreview'
import CommentsPreview from './wp/CommentsPreview'
import AuthorPreview from './wp/AuthorPreview'
import TaxonomyPreview from './wp/TaxonomyPreview'
import PricePreview from './woo/PricePreview'
import StockPreview from './woo/StockPreview'
import RatingPreview from './woo/RatingPreview'
import SkuPreview from './woo/SkuPreview'
import BrandsPreview from './woo/BrandsPreview'

import { useBlockSupportsCustom } from '../hooks/use-block-supports-custom'
import AttributesPreview from './woo/AttributesPreview'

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

	colors,
}) =&gt; {
	const ref = useRef(null)
	const shadowMutationRef = useRef(null)

	const { product, isLoading } =
		wc.wcBlocksSharedContext.useProductDataContext()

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

	if (isLoading) {
		return <spinner></spinner>
	}

	let Component = null

	if (fieldDescriptor.id === 'price') {
		Component = PricePreview
	}

	if (fieldDescriptor.id === 'stock_status') {
		Component = StockPreview
	}

	if (fieldDescriptor.id === 'brands') {
		Component = BrandsPreview
	}

	if (fieldDescriptor.id === 'rating') {
		Component = RatingPreview
	}

	if (fieldDescriptor.id === 'sku') {
		Component = SkuPreview
	}

	if (fieldDescriptor.id === 'attributes') {
		Component = AttributesPreview
	}

	let css = ''

	if (previewData.css) {
		css += previewData.css
	}

	if (Component) {
		return (
			<tagname style="{{" ... classname="{classnames(" blockprops.classname borderprops.classname previewdata.classname>
				{css &amp;&amp; <style>{css}</style>}

				<contentwithbeforeandafter before="{before}" after="{after}">
					<component attributes="{attributes}" postid="{postId}" posttype="{postType}" termid="{termId}" taxonomy="{taxonomy}" fallback="{fallback}" fieldsdescriptor="{fieldsDescriptor}"></component>
				</contentwithbeforeandafter>
			</tagname>
		)
	}

	return null
}

const WooFieldPreview = (props) =&gt; {
	const { fieldDescriptor, postId } = props

	const { withProductDataContext } = wc.wcBlocksSharedHocs

	return withProductDataContext(TextField)({
		...props,
		productId: postId,
	})
}

export default WooFieldPreview
</p></body></html>
