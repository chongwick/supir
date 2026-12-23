const instant = Temporal.Instant.from('1969-07-20T20:17:00Z');
const zdt = instant.toZonedDateTimeISO('America/New_York');
assertEquals(zdt.offset, "-04:00");
