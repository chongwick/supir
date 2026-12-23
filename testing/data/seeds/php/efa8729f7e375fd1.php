<?php
$actual = new DateTimeImmutable("2022-07-21 15:00:10");
$delta    = new \DateInterval(sprintf('PT%dS', 0));
$delta->f = 0.9;

$expectedLower = $actual->sub($delta);
$expectedUpper = $actual->add($delta);

echo $expectedLower->format( 'H:i:s.u U' ), "\n";
echo $actual       ->format( 'H:i:s.u U' ), "\n";
echo $expectedUpper->format( 'H:i:s.u U' ), "\n";

var_dump($actual < $expectedLower, $actual > $expectedUpper);
?>
