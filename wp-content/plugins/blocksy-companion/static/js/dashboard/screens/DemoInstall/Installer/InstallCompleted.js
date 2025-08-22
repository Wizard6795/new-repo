<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>import {
	createElement,
	Component,
	useEffect,
	useState,
	useRef,
	createContext,
	useContext,
	Fragment
} from '@wordpress/element'

import { __ } from 'ct-i18n'
import cn from 'classnames'

import DashboardContext from '../../../DashboardContext'

const InstallCompleted = () =&gt; {
	const { home_url, customizer_url } = useContext(DashboardContext)

	return (
		</p><div classname="ct-install-success">
			<h2>{__('Starter Site Imported Successfully', 'blocksy-companion')}</h2>

			<p>
				{__(
					'Now you can view your website or start customizing it',
					'blocksy-companion'
				)}
			</p>

			<div>
				<a href="/wp-content/plugins/blocksy-companion/static/js/dashboard/screens/DemoInstall/Installer/%7Bcustomizer_url%7D" classname="ct-button">
					{__('Customize', 'blocksy-companion')}
				</a>

				<a href="/wp-content/plugins/blocksy-companion/static/js/dashboard/screens/DemoInstall/Installer/%7Bhome_url%7D" target="_blank" classname="ct-button-primary">
					{__('View site', 'blocksy-companion')}
				</a>
			</div>
		</div>
	)
}

export default InstallCompleted
</body></html>
