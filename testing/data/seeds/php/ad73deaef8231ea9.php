<?php

$values = [
	null,
	false,
	true,
	10,
	"string",
	[],
	STDOUT,
	new stdClass(),
];

foreach ($values as $val) {
	var_dump(doubleval($val) === floatval($val));
}
?>
