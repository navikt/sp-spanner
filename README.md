# 🪣 Spanner 🪣

Utviklerverktøy som viser hvordan Spleis ser en person, på en mer oversiktlig måte enn rå JSON.

## Hva appen gjør

Utvikleren søker opp en person med fødselsnummer eller aktør-ID og får se personen slik Spleis har lagret den, sammen med aktivitetsloggen. Spanner kan også vise enkelthendelser som Spleis har mottatt. Bare medlemmer av bestemte Azure AD-grupper får logge inn, og alle oppslag blir auditlogget.

## Moduler

| Modul | Hva den gjør |
|---|---|
| [sp-spanner](sp-spanner) | Appen `spanner`. Serverer frontenden og henter data fra Spleis og Sparsom. Kjører i dev og prod. |
| [frontend](frontend/README.md) | Brukergrensesnittet. |
| [spannerish](spannerish/README.md) | Appen `spannerish`. Viser personer og hendelser fra JSON-filer i stedet for fra Spleis. Kjører i dev. |

Imagene heter `sp-spanner` og `sp-spanner-spannerish` etter repoet. Nais-applikasjonene heter av historiske grunner `spanner` og `spannerish`, og ikke `sp-spanner` og `sp-spanner-spannerish`.

## Integrasjoner

- **Henter** personen og hendelser fra Spleis (`spleis-api`).
- **Henter** aktivitetsloggen fra Sparsom (`sparsom-api`).
- **Henter** fødselsnummer og aktør-ID fra Speed (`speed-api`).
- **Lager og slår opp** person-pseudo-ID-er i Valkey-instansen `personpseudoid`. Frontenden bruker pseudo-ID-en i stedet for fødselsnummeret.

## Lokal utvikling

Det er mulig å teste lokalt med OAuth, audit-logging og ekte kall til backend.

#### Hva trenger du?

- docker, docker compose

1. `./gradlew build :sp-spanner:jibDockerBuild` (bygger imaget `sp-spanner` med jib)
2. `docker compose up`, legg på `-d` hvis du vil at den skal kjøre detached (altså i bakgrunnen)
3. Stoppes ved å kjøre `docker compose down` i samme mappe man kjørte `up` fra

Da når du spanner på http://localhost:8080.

Hvis du har gjort endringer i backend-koden må du selv sørge for bygging av nytt image med
`./gradlew :sp-spanner:jibDockerBuild`.

Hele runden: `./gradlew build :sp-spanner:jibDockerBuild && docker compose up -d`

![Eventuelt sånn](https://github.com/navikt/sp-spanner/blob/main/docs/spanner-instruksjoner.png?raw=true)

## Henvendelser

Spørsmål knyttet til koden eller prosjektet kan stilles som issues her på GitHub.

Interne henvendelser kan sendes via Slack i kanalen [#sykepenger-værsågod](https://nav-it.slack.com/archives/C019637N90X).
