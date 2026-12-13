plugins {
    id("no.nav.sykepenger.gradle-plugins.deployable")
}

sykepengerDeployable {
    mainClass = "FilbackendKt"
}

dependencies {
    implementation(libs.ktor.server.core)
    implementation(libs.ktor.server.cio)
    implementation(libs.ktor.serialization.jackson3)
    implementation(libs.logback.classic)
    implementation(libs.logstash.logback.encoder) {
        exclude("com.fasterxml.jackson.core")
        exclude("com.fasterxml.jackson.dataformat")
    }
}

tasks {
    processResources {
        from("${rootProject.projectDir}/frontend/dist") {
            into("static")
        }
    }
}
