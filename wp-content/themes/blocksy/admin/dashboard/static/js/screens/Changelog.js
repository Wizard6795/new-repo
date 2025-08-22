<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import { createElement, useState, useEffect } from '@wordpress/element'
import { dateI18n } from '@wordpress/date'
import { __, sprintf } from 'ct-i18n'
import classnames from 'classnames'
import { Transition, animated } from 'react-spring'

const encodedStr = (rawStr) =&gt;
	rawStr.replace(/[\u00A0-\u9999\&amp;]/g, (i) =&gt; '' + i.charCodeAt(0) + ';')

let changelog_cache = null

const parseChangelog = (changelog, { hasBetas } = {}) =&gt;
	encodedStr(changelog)
		.replace(/\r/g, '')
		.replace(/(\r\n|\r|\n){3,}/g, '$1\n\n')
		.split('\n\n')
		.map((versionDescriptor) =&gt; {
			let [version, date] = versionDescriptor.split(/\r?\n/)[0].split(':')

			return {
				version,
				date: dateI18n('F j, Y', new Date(date.trim())),
				descriptor: versionDescriptor,
			}
		})
		.filter(({ version }) =&gt;
			hasBetas ? true : version.indexOf('beta') === -1
		)

const SingleVersion = ({ versionDescriptor }) =&gt; {
	const [_, ...allReleaseChanges] =
		versionDescriptor.descriptor.split(/\r?\n/)

	return (
		<section>
			<h2>
				{sprintf(
					// translators: placeholder here means the actual version.
					__('Version: %s', 'blocksy'),
					versionDescriptor.version
				)}
				<span>
					{sprintf(
						// translators: placeholder here means the actual date.
						__('Released on %s', 'blocksy'),
						versionDescriptor.date
					)}
				</span>
			</h2>

			<div classname="ct-release-info" dangerouslysetinnerhtml="{{" __html:><li>

                        ${allReleaseChanges
							.join('\n')
							.trim()
							.split('\n')
							.map((c) =&gt; c.replace(/^-\s/, ''))
							.map((c) =&gt;
								c.replace(/`(.*?)`/g, '<code>$1</code>')
							)
							.map((c) =&gt;
								c.replace(
									/\[(.*?)\]\((.*?)\)/g,
									'<a href="/wp-content/themes/blocksy/admin/dashboard/static/js/screens/%242">$1</a>'
								)
							)
							.join('</li><li>')}
                        </li>`

						.replace(
							/New:/g,
							'<span class="new" title="New"></span>'
						)
						.replace(
							/Improvement:/g,
							'<span class="improvement" title="Enhance"></span>'
						)
						.replace(
							/Fix:/g,
							'<span class="fix" title="Fix"></span>'
						),
				}}
			/&gt;
		
	)
}

export default () =&gt; {
	const [isLoading, setIsLoading] = useState(!changelog_cache)
	const [changelog, setChangelog] = useState(changelog_cache)
	const [currentChangelog, setCurrentChangelog] = useState(0)

	let hasBetas = false

	if (
		window.ctDashboardLocalizations &amp;&amp;
		window.ctDashboardLocalizations.plugin_data &amp;&amp;
		window.ctDashboardLocalizations.plugin_data.has_beta_consent
	) {
		hasBetas = window.ctDashboardLocalizations.plugin_data.has_beta_consent
	}

	const syncChangelog = async (verbose = false) =&gt; {
		if (verbose) {
			setIsLoading(true)
		}

		const body = new FormData()
		body.append('action', 'get_latest_changelog')

		try {
			const response = await fetch(ctDashboardLocalizations.ajax_url, {
				method: 'POST',
				body,
			})

			if (response.status === 200) {
				const { success, data } = await response.json()
				if (success &amp;&amp; data.changelog) {
					setChangelog(data.changelog)
					changelog_cache = data.changelog
				}
			}
		} catch (e) {}

		setIsLoading(false)
	}

	useEffect(() =&gt; {
		syncChangelog(!changelog_cache)
	}, [])

	return (
		<section classname="ct-changelog-wrapper">
			<transition items="{isLoading}" from="{{" opacity: enter="{[{" leave="{[{" initial="{null}" config="{(key," phase> {
					return phase === 'leave'
						? {
								duration: 300,
						  }
						: {
								delay: 300,
								duration: 300,
						  }
				}}&gt;
				{(props, isLoading) =&gt; {
					if (isLoading) {
						return (
							<animated.p classname="ct-loading-text" style="{props}">
								<svg width="16" height="16" viewbox="0 0 100 100">
									<g transform="translate(50,50)">
										<g transform="scale(1)">
											<circle cx="0" cy="0" r="50" fill="currentColor"></circle>
											<circle cx="0" cy="-26" r="12" fill="#ffffff" transform="rotate(161.634)">
												<animatetransform attributename="transform" type="rotate" calcmode="linear" values="0 0 0;360 0 0" keytimes="0;1" dur="1s" begin="0s" repeatcount="indefinite"></animatetransform>
											</circle>
										</g>
									</g>
								</svg>

								{__('Loading changelog...', 'blocksy')}
							</animated.p>
						)
					}

					return (
						<animated.div style="{props}">
							<div classname="{classnames('changelog-info'," changelog changelog.length> 1,
								})}&gt;
								{changelog &amp;&amp; changelog.length &gt; 1 &amp;&amp; (
									<ul classname="changelog-sources">
										{changelog.map(({ title }, index) =&gt; (
											<li classname="{classnames({" active: index="==" currentchangelog onclick="{()">
													setCurrentChangelog(index)
												}
												key={title}&gt;
												{title}
											</li>
										))}
									</ul>
								)}

								<ul classname="changelog-explanation">
									<li>
										<span classname="new"></span>{' '}
										{__('New', 'blocksy')}
									</li>
									<li>
										<span classname="fix"></span>{' '}
										{__('Fix', 'blocksy')}
									</li>
									<li>
										<span classname="improvement"></span>
										{__('Improvement', 'blocksy')}
									</li>
								</ul>
							</div>
							<div classname="changelog-items">
								{changelog[currentChangelog].changelog
									? parseChangelog(
											changelog[currentChangelog]
												.changelog,

											{ hasBetas }
									  ).map((versionDescriptor) =&gt; (
											<singleversion key="{versionDescriptor.version}" versiondescriptor="{"></singleversion>
									  ))
									: __(
											'No changelog present at the moment.',
											'blocksy'
									  )}
							</div>
						</animated.div>
					)
				}}
			</transition>
		</section>
	)
}
</div></section></p></body></html>
