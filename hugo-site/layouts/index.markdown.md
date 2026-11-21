{{- if site.Params.alternative_homepage -}}
  {{- with site.GetPage "/homepage-alternative" -}}# {{ .Title }}

{{ .RawContent }}{{ end -}}
{{- else if partial "exception/homepage-only.html" . -}}
  {{- with site.GetPage "/record" -}}# {{ .Params.account_title }}

*{{ .Params.account_description }}*

<span id="start-here"></span>

{{ partial "record/account-source.html" (dict "source" .RawContent "hideRelated" true) }}
  {{- end -}}

{{ else -}}
  {{- $active := partial "exception/resolve-active-page.html" . -}}
  {{- if ne $active.RelPermalink .RelPermalink -}}# {{ $active.Title }}

{{ with $active.Description }}{{ . }}

{{ end -}}
{{ partial "repos-source.html" $active.RawContent }}
  {{- else -}}# {{ .LinkTitle }}

{{ partial "homepage-hub-text.md" . }}
  {{- end -}}
{{ end -}}
{{ if not site.Params.alternative_homepage }}
Original content: all rights reserved. Linking is permitted. Republication requires prior written permission. [Content-use policy]({{ "policies/content-use/" | absURL }}).
{{- end -}}
