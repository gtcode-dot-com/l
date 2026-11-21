{{- $hub := .Params.hub -}}
> “{{ $hub.quote }}”
>
> [{{ $hub.attribution }}]({{ $hub.quote_source | absURL }})

{{ $hub.dek }}

{{ with site.GetPage "/record" -}}
[Read The Record]({{ .Permalink }}) · 25 entries covering 2015–2026, with open questions and dated corrections.
{{ end }}
## How to read this archive
{{ range $hub.evidence }}
- **{{ .label }}** — {{ .description }}
{{- end }}

## Featured investigations

{{ with site.GetPage "/record" -}}
[“{{ $hub.thesis }}”]({{ .Permalink }}#case-outcomes)
{{ end }}
{{ range $hub.groups -}}
### {{ .title }}
{{ range .files }}
{{- $file := . }}
{{- with site.GetPage .path }}
- [{{ $file.title }}]({{ .Permalink }}) — {{ $file.hook }}
{{- end }}
{{- end }}

{{ end -}}
[All Hawaiʻi Courts files]({{ "hawaii-courts/" | absURL }})

## Where things stand
{{ range $hub.outcomes }}
- {{ .date }} · [{{ .body }}]({{ .href | absURL }}) — {{ .result }}
{{- end }}

## What the records could test
{{ range $hub.records }}
- [{{ .title }}]({{ .href | absURL }}) — {{ .question }}
{{- end }}
