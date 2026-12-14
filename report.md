---
layout: default
title: Report a vulnerability
permalink: /report/
---

# Report a vulnerability

Use this form to send a report to the Kitabisa security team. Read the [policy](/) first: it defines the scope, what we expect from you, and the Safe Harbor.

<form id="report-form" action="/api/report" method="post" enctype="multipart/form-data" data-email="{{ site.email }}">
	<label for="name">Your name</label>
	<input type="text" id="name" name="name" maxlength="100" autocomplete="name" required>

	<label for="email">Your email</label>
	<input type="email" id="email" name="email" maxlength="254" autocomplete="email" required>
	<p class="help">We reply to this address.</p>

	<label for="asset">Affected asset</label>
	<select id="asset" name="asset" required>
		<option value="" selected disabled>Choose an asset</option>
		{% for scope in site.scopes.in %}
		<option>{{ scope.value | strip_html | escape }}</option>
		{% endfor %}
		<option>Other (name it in the description)</option>
	</select>

	<label for="title">Title</label>
	<input type="text" id="title" name="title" maxlength="200" required>
	<p class="help">One line that names the vulnerability.</p>

	<label for="description">Description</label>
	<textarea id="description" name="description" maxlength="20000" required></textarea>
	<p class="help">Report one vulnerability, or one chain of vulnerabilities. Send each additional vulnerability as a separate report.</p>

	<label for="steps">Steps to reproduce (proof of concept)</label>
	<textarea id="steps" name="steps" maxlength="20000" required></textarea>
	<p class="help">Include a working proof of concept that you reproduced yourself on an in-scope system. We close reports with unverified or fabricated findings.</p>

	<label for="impact">Impact</label>
	<textarea id="impact" name="impact" maxlength="20000" required></textarea>
	<p class="help">What an attacker could do by exploiting this vulnerability.</p>

	<label for="attachments">Attachments (optional)</label>
	<input type="file" id="attachments" name="attachments" multiple accept=".png,.jpg,.jpeg,.gif,.webp,.mp4,.webm,.mov,.pdf,.txt,.log,.har,.json,.zip">
	<p class="help">Up to 5 files and 10 MB in total. Allowed types: png, jpg, jpeg, gif, webp, mp4, webm, mov, pdf, txt, log, har, json, zip. Link larger videos instead of attaching them.</p>

	<label class="check" for="one_report">
		<input type="checkbox" id="one_report" name="one_report" value="yes" required>
		This report covers one vulnerability, or one chain of vulnerabilities, and I followed the <a href="/">policy</a>.
	</label>

	<div class="cf-turnstile" data-sitekey="{{ site.report.turnstile_sitekey }}"></div>

	<button type="submit">Send report</button>
	<p id="report-status" role="status"></p>
</form>

This form is not end-to-end encrypted. To encrypt your report, email it to **{{ site.email }}** with [this PGP key](/cert.txt).

<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
<script src="{{ site.baseurl }}/assets/js/report.js" defer></script>
