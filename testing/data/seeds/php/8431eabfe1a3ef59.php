<?php
$date = new \DateTimeImmutable('2023-01-25T00:00:00+00:00');
echo $date->format('Y-m-d\TH:i:sp'), "\n";

$date = new \DateTimeImmutable('2023-01-25T00:00:00-00:00');
echo $date->format('Y-m-d\TH:i:sp'), "\n";
?>
