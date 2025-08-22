<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement, RawHTML } from '@wordpress/element'

import { Spinner } from '@wordpress/components'

import { __ } from 'ct-i18n'
import { useTaxBlockData } from './hooks/use-tax-block-data'

const Preview = ({ attributes }) =&gt; {
	const { blockData } = useTaxBlockData({ attributes })

	if (!blockData || !blockData.block) {
		return <spinner></spinner>
	}

	return (
		
			<rawhtml>{blockData.block}</rawhtml>
			{blockData &amp;&amp; blockData.dynamic_styles &amp;&amp; (
				<style>{blockData.dynamic_styles}</style>
			)}
		&gt;
	)
}

export default Preview
</p></body></html>
