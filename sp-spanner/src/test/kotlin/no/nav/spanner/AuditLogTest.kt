package no.nav.spanner.no.nav.spanner

import no.nav.spanner.AuditLogger
import org.junit.jupiter.api.Assertions
import org.junit.jupiter.api.Test

class AuditLogTest {
    @Test
    fun `fødselsnummer får ledende nuller`() {
        Assertions.assertEquals("01010012345", AuditLogger.duid(fnr = 1010012345L, aktorId = null))
    }

    @Test
    fun `aktørId brukes når fødselsnummer mangler`() {
        Assertions.assertEquals("1000000000000", AuditLogger.duid(fnr = null, aktorId = 1000000000000L))
    }

    @Test
    fun `om både fnr og aktørId er oppgitt, logger vi fnr`() {
        Assertions.assertEquals("01010012345", AuditLogger.duid(fnr = 1010012345L, aktorId = 1000000000000L))
    }
}
