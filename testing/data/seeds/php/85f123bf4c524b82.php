<?php
date_default_timezone_set('UTC');

$time=-62167046400; // 0000-01-03 0-01-1

for ($i = -10; $i < 10; $i++ )
{
	echo date('Y-m-d o-W-N', $time + ($i * 86400)), "\n";
}
?>
