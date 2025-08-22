<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement, Component, useState } from '@wordpress/element'
import { __, sprintf } from 'ct-i18n'

const SinglePremiumPlugin = ({ status, plugin, onPluginsSync }) =&gt; {
	const [isLoading, setIsLoading] = useState(false)

	const makeAction = async (plugin, actionName) =&gt; {
		const body = new FormData()

		body.append('plugin', plugin)
		body.append('action', actionName)
		body.append('nonce', ctDashboardLocalizations.dashboard_actions_nonce)

		setIsLoading(true)

		try {
			await fetch(ctDashboardLocalizations.ajax_url, {
				method: 'POST',
				body,
			})

			onPluginsSync()
		} catch (e) {}

		setIsLoading(false)
	}

	return (
		</p><li>
			<h4 classname="ct-plugin-title">
				{plugin.title}

				{isLoading &amp;&amp; (
					<svg width="15" height="15" viewbox="0 0 100 100">
						<g transform="translate(50,50)">
							<g transform="scale(1)">
								<circle cx="0" cy="0" r="50" fill="#687c93"></circle>
								<circle cx="0" cy="-26" r="12" fill="#ffffff" transform="rotate(161.634)">
									<animatetransform attributename="transform" type="rotate" calcmode="linear" values="0 0 0;360 0 0" keytimes="0;1" dur="1s" begin="0s" repeatcount="indefinite"></animatetransform>
								</circle>
							</g>
						</g>
					</svg>
				)}
			</h4>

			{plugin.description &amp;&amp; (
				<div classname="ct-plugin-description">
					{plugin.description}
				</div>
			)}

			<div classname="ct-plugin-actions">
				{status === 'activated' &amp;&amp; (
					<a onclick="{()">
							makeAction(plugin.name, 'premium_plugin_deactivate')
						}
						className="ct-button"&gt;
						{__('Deactivate', 'blocksy')}
					</a>
				)}

				{status === 'deactivated' &amp;&amp; (
					<a onclick="{()">
							makeAction(plugin.name, 'premium_plugin_activate')
						}
						className="ct-button-primary"&gt;
						{__('Activate', 'blocksy')}
					</a>
				)}

				{status === 'uninstalled' &amp;&amp;
					!plugin.comingsoon &amp;&amp;
					plugin.type !== 'link' &amp;&amp; (
						<a onclick="{()">
								makeAction(
									plugin.name,
									'premium_plugin_download'
								)
							}
							className="ct-button"&gt;
							{__('Install', 'blocksy')}
						</a>
					)}

				{status === 'uninstalled' &amp;&amp;
					!plugin.comingsoon &amp;&amp;
					plugin.type === 'link' &amp;&amp; (
						<a href="/wp-content/themes/blocksy/admin/dashboard/static/js/components/%7Bplugin.link%7D" classname="ct-button" target="_blank">
							{__('Download', 'blocksy')}
						</a>
					)}

				{status === 'uninstalled' &amp;&amp; plugin.comingsoon &amp;&amp; (
					<span classname="ct-badge">
						{__('COMING SOON', 'blocksy')}
					</span>
				)}
			</div>
		</li>
	)
}

export default SinglePremiumPlugin
</body></html>
