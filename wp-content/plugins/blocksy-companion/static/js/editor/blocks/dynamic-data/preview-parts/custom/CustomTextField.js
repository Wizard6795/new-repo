<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement, Fragment } from '@wordpress/element'

import {
	useBlockProps,
	__experimentalUseBorderProps as useBorderProps,
} from '@wordpress/block-editor'

import classnames from 'classnames'

import { useBlockSupportsCustom } from '../../hooks/use-block-supports-custom'

const CustomTextField = ({
	fieldDescriptor,
	attributes,
	attributes: { align, tagName: TagName, before, after, fallback },
	fieldData,

	colors,
}) =&gt; {
	const blockProps = useBlockProps({
		className: classnames('ct-dynamic-data', {
			[`has-text-align-${align}`]: align,
		}),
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

	let isFallback = false

	let valueToRender = fieldData || ''

	if (!valueToRender) {
		isFallback = true
		valueToRender = fallback || `Dynamic data: ${fieldDescriptor?.label}`
	}

	if (!isFallback &amp;&amp; valueToRender &amp;&amp; typeof valueToRender === 'string') {
		valueToRender = before + valueToRender + after
	}

	let css = ''

	if (previewData.css) {
		css += previewData.css
	}

	return (
		<fragment>
			<tagname style="{{" ... classname="{classnames(" blockprops.classname borderprops.classname previewdata.classname dangerouslysetinnerhtml="{{" __html: valuetorender></tagname>

			{css &amp;&amp; <style>{css}</style>}
		</fragment>
	)
}

export default CustomTextField
</p></body></html>
