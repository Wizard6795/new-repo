<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import {
	createElement,
	useState,
	useContext,
	Fragment,
} from '@wordpress/element'
import { DragDropContext } from '../BuilderRoot'
import cls from 'classnames'
import Panel, { PanelMetaWrapper } from '../../../../options/options/ct-panel'
import { getValueFromInput } from '../../../../options/helpers/get-value-from-input'

import { __ } from 'ct-i18n'
import Overlay from '../../../components/Overlay'

const PanelsEmptyOverlay = ({ isShowing, setIsShowing }) =&gt; {
	return (
		<overlay items="{isShowing}" classname="ct-admin-modal ct-reset-options" ondismiss="{()"> setIsShowing(false)}
			render={() =&gt; (
				<div classname="ct-modal-content">
					<h2 classname="ct-modal-title">
						{__('Action Required!', 'blocksy')}
					</h2>
					<p>
						{__(
							'Please install and activate the Blocksy Companion plugin to get access to all transparent and sticky header features.',
							'blocksy'
						)}
					</p>

					<div classname="ct-modal-actions has-divider" data-buttons="2">
						<button onclick="{(e)"> {}} className="button"&gt;
							{__('Cancel', 'blocksy')}
						</button>

						<a href="/wp-content/themes/blocksy/static/js/customizer/panels-builder/placements/builder-sidebar/%7B%60%24%7Bct_customizer_localizations.wp_admin_url%7D/plugins.php%60%7D" classname="button button-primary" onclick="{(e)"> {}}&gt;
							{__('Go to plugins', 'blocksy')}
						</a>
					</div>
				</div>
			)}
		/&gt;
	)
}

const PanelsManager = () =&gt; {
	const [isShowing, setIsShowing] = useState(false)

	const secondaryItems =
		ct_customizer_localizations.header_builder_data.secondary_items.header
	const allItems = ct_customizer_localizations.header_builder_data.header

	const {
		builderValue,
		option,
		builderValueCollection,
		builderValueDispatch,
		panelsActions,
	} = useContext(DragDropContext)

	const allSections = builderValueCollection.sections.filter(
		({ id }) =&gt;
			id !== 'type-2' &amp;&amp; id !== 'type-3' &amp;&amp; id.indexOf('ct-custom') === -1
	)

	return (
		<ul classname="{cls('ct-panels-manager')}">
			{allSections.map(({ name, id }) =&gt; {
				let panelLabel =
					name ||
					{
						'type-1': __('Global Header', 'blocksy'),
					}[id] ||
					id

				const panelId = `builder_header_panel_${id}`

				const headerOptions =
					ct_customizer_localizations.header_builder_data.header_data
						.header_options

				const option = {
					label: panelLabel,
					'inner-options': headerOptions,
				}

				return (
					<fragment>
						<panelsemptyoverlay isshowing="{isShowing}" setisshowing="{setIsShowing}"></panelsemptyoverlay>

						<panelmetawrapper id="{panelId}" key="{id}" option="{option}" getactualoption="{({" open> (
								<fragment>
									{Object.keys(headerOptions).length &gt; 0 &amp;&amp;
										id === builderValue.id &amp;&amp; (
											<panel id="{panelId}" getvalues="{()">
													builderValue.settings || {}
												}
												option={option}
												onChangeFor={(
													optionId,
													optionValue
												) =&gt; {
													builderValueDispatch({
														type: 'BUILDER_GLOBAL_SETTING_ON_CHANGE',
														payload: {
															optionId,
															optionValue,
															values: getValueFromInput(
																headerOptions,
																Array.isArray(
																	builderValue.settings
																)
																	? {}
																	: builderValue.settings ||
																			{}
															),
														},
													})
												}}
												view="simple"
											/&gt;
										)}

									{id === builderValue.id &amp;&amp; (
										<li classname="{cls({" active: id="==" buildervalue.id onclick="{()"> {
												if (
													Object.keys(headerOptions)
														.length &gt; 0
												) {
													open()
												} else {
													setIsShowing(true)
												}
											}}&gt;
											<span classname="ct-panel-name">
												{panelLabel}
											</span>
										</li>
									)}
								</panel></fragment>
							)}
						/&gt;
					</panelmetawrapper></fragment>
				)
			})}
		</ul>
	)
}

export default PanelsManager
</overlay></p></body></html>
