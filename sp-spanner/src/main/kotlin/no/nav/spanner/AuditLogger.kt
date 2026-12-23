package no.nav.spanner

import io.ktor.http.HttpMethod.Companion.Get
import io.ktor.http.HttpMethod.Companion.Post
import io.ktor.http.HttpMethod.Companion.Put
import io.ktor.server.application.*
import io.ktor.server.auth.*
import io.ktor.server.auth.jwt.*
import io.ktor.server.request.*
import io.ktor.server.routing.RoutingContext
import no.nav.spanner.AuditLogger.Operasjon.*
import no.nav.sykepenger.libs.logging.Oppslagslogger

internal class AuditLogger(
    private val brukerIdent: String,
) {
    fun log(call: ApplicationCall) {
        val operasjon =
            when (call.request.httpMethod) {
                Get -> LES
                Post, Put -> SKRIV
                else -> UKJENT
            }
        val fnr = call.request.headers[IdType.FNR.header]
        val aktorId = call.request.headers[IdType.AKTORID.header]
        oppslagslogger.logg(
            eventClassId = operasjon.logString,
            suid = brukerIdent,
            duid = duid(fnr?.toLong(), aktorId?.toLong()),
            "request" to call.request.path(),
        )
    }

    enum class Operasjon(
        val logString: String,
    ) {
        LES("audit:access"),
        SKRIV("audit:update"),
        UKJENT("audit:unknown"),
    }

    companion object {
        private val oppslagslogger = Oppslagslogger(deviceProduct = "Spanner", name = "Sporingslogg")

        internal fun duid(
            fnr: Long?,
            aktorId: Long?,
        ): String? = fnr?.toString()?.padStart(11, '0') ?: aktorId?.toString()

        fun RoutingContext.audit() = call.principal<JWTPrincipal>()?.audit()?.log(call)

        fun JWTPrincipal.audit(): AuditLogger {
            val ident = requireNotNull(this["NAVident"]) { "NAVident mangler i tokenet" }
            return AuditLogger(ident)
        }
    }
}
