(() => {
	const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;

	const form = document.getElementById("report-form");
	const status = document.getElementById("report-status");
	const button = form.querySelector("button[type=submit]");
	const fallback = `Try again later, or email ${form.dataset.email}.`;

	function show(message, ok) {
		status.textContent = message;
		status.className = ok ? "report-ok" : "report-error";
	}

	// A Turnstile token works once, so every attempt that reached the server needs a new one.
	function resetChallenge() {
		if (window.turnstile) {
			window.turnstile.reset();
		}
	}

	form.addEventListener("submit", async (event) => {
		event.preventDefault();

		const total = [...form.elements.attachments.files].reduce((sum, file) => sum + file.size, 0);
		if (total > MAX_ATTACHMENT_BYTES) {
			show("The attachments are larger than 10 MB in total. Remove some, or link them instead.", false);
			return;
		}

		button.disabled = true;
		show("Sending...", true);
		try {
			const response = await fetch(form.action, { method: "POST", body: new FormData(form) });
			// A proxy error page isn't JSON, so fall back to a generic message.
			const result = await response.json().catch(() => null);
			if (response.ok && result?.ok) {
				form.reset();
				show("Report sent. Thank you.", true);
			} else {
				show(result?.error ?? `The report was not sent (HTTP ${response.status}). ${fallback}`, false);
			}
		} catch {
			show(`The report was not sent. ${fallback}`, false);
		}
		// Re-enable first: reset() throws when the widget never rendered, such as with a bad site key.
		button.disabled = false;
		resetChallenge();
	});
})();
