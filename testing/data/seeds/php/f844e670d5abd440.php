<?php
function showTransitions(string $tzid, int $from)
{
	$to = $from + ((2.5 * 366) * 24 * 60 * 60);

	echo "{$tzid} from @{$from}-@{$to}:\n\n";

	$tz = new DateTimeZone($tzid);
	foreach ($tz->getTransitions($from, $to) as $t) {
		printf("%12d %s %6d %s %s\n", $t['ts'], $t['time'], $t['offset'], $t['isdst'] ? "DST" : " x ", $t['abbr']);
	}
	echo "\n";
}


showTransitions('Europe/London', 1648342200);
showTransitions('America/Los_Angeles', 1648557596); // GH Issue 7752
showTransitions('America/Chicago', 1293861600);     // PHP Bug 81660
showTransitions('Europe/Paris', 1645095600);        // GH Issue 8108
?>
