<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">
<html><body><p>const store = {}

const cachedFetch = (url) =&gt;
	store[url]
		? new Promise((resolve) =&gt; {
				resolve(store[url])
				if (!window.ct_customizer_localizations) {
					store[url] = store[url].clone()
				}
		  })
		: new Promise((resolve) =&gt;
				fetch(url).then((response) =&gt; {
					resolve(response)

					if (!window.ct_customizer_localizations) {
						store[url] = response.clone()
					}
				})
		  )

export const loadPage = (args = {}) =&gt; {
	args = {
		el: null,
		// prev | next
		action: null,

		...args,
	}

	if (!args.el) {
		return
	}

	if (!args.action) {
		return
	}

	if (args.el.classList.contains('ct-loading')) {
		return
	}

	let currentPage = parseInt(args.el.dataset.page, 10)

	if (args.action === 'prev' &amp;&amp; currentPage === 1) {
		return
	}

	if (args.el.querySelectorAll('.ct-trending-block-item').length  -1) {
		if (args.action === 'next') {
			return
		}
	}

	args.el.querySelectorAll('.ct-trending-block-item').forEach((el, idx) =&gt; {
		el.style.opacity = 0
		el.style.transform = 'translateY(3px)'
		el.style.transitionDelay = `${idx ? idx * 0.15 - 0.05 : 0}s`
	})

	let newPage = args.action === 'prev' ? currentPage - 1 : currentPage + 1

	Promise.all([
		new Promise((resolve) =&gt; {
			requestAnimationFrame(() =&gt; {
				setTimeout(() =&gt; resolve(), 650)
			})
		}),

		cachedFetch(
			`${ct_localizations.ajax_url}?action=blocksy_get_trending_posts&amp;page=${newPage}`
		).then((response) =&gt; response.json()),
	]).then(([_, { success, data }]) =&gt; {
		if (!success) {
			return
		}

		let {
			posts: { is_last_page, posts },
		} = data

		args.el.dataset.page = `${newPage}${is_last_page ? ':last' : ''}`
		;[...args.el.querySelectorAll('.ct-trending-block-item')].map((el) =&gt;
			el.remove()
		)

		posts.map((post, idx) =&gt;
			args.el.insertAdjacentHTML(
				'beforeend',

				`</p><div class="ct-trending-block-item" style="opacity: 0; transform: translateY(3px); transition-delay: ${
					idx ? idx * 0.15 - 0.05 : 0
				}s;">
					${post.image}

					<div class="ct-trending-block-item-content">
						${post.taxonomy}
						<a href="/wp-content/plugins/blocksy-companion/framework/extensions/trending/static/js/%24%7Bpost.url%7D" class="ct-post-title">
							${post.title}
						</a>
						${post.price}
					</div>
				`
			)
		)

		setTimeout(() =&gt; {
			args.el
				.querySelectorAll('.ct-trending-block-item')
				.forEach((el, idx) =&gt; {
					el.style.opacity = 1
					el.style.transform = 'translateY(0)'
					el.style.transitionDelay = `${idx ? idx * 0.15 - 0.05 : 0}s`
				})

			requestAnimationFrame(() =&gt; {
				setTimeout(() =&gt; {
					args.el
						.querySelectorAll('.ct-trending-block-item')
						.forEach((el) =&gt; {
							el.removeAttribute('style')
						})
				}, 650)
			})
		}, 50)
	})
}
</div></body></html>
