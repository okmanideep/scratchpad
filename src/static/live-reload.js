document.addEventListener("DOMContentLoaded", function() {
	const path = window.location.pathname
	const ws = new WebSocket(`ws://localhost:${window.WEBSOCKET_PORT}${path}`)
	ws.onopen = () => {
		console.log("Connected")
	}

	ws.onmessage = (msg) => {
		const payload = JSON.parse(msg.data)

		console.log('message', payload.type);
		if (payload.type === 'update') {
			window.location.reload()
		}
	}
})
