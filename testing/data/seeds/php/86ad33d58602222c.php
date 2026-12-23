<?php

$timezones = [
    '+03:00:30',
    '-03:00:30',
];

foreach ($timezones as $timezone) {
  echo "--- Testing timezone $timezone ---\n";
  $tz = new DateTimeZone($timezone);
  $dt = new DateTimeImmutable('2025-04-01', $tz);
  var_dump($dt->format('e'));
  var_dump($dt);
  var_dump(unserialize(serialize($dt))->getTimezone());
}

?>
