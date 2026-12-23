<?php

function cmp($l, $r) {
	echo @match ($l <=> $r) {
		0 => "EQUAL",
		1 => match ($r <=> $l) {
			-1 => "GREATER THAN",
			1 => "UNCOMPARABLE",
		},
		-1 => "LESS THAN",
	};
}

class test {
}

$values = [
	'null' => null,
	'false' => false,
	'true' => true,
	'i-5' => -5,
	'i0' => 0,
	'i10' => 10,
	'f-5' => -5.0,
	'f0' => 0.0,
	'f2.5' => 2.5,
	'f10' => 10.0,
	's""' => "",
	's"str"' => "str",
	's"-5"' => "-5",
	's"0"' => "0",
	's"2.5"' => "2.5",
	's"10"' => "10",
	'a[]' => [],
	'a[1, 2, 3]' => [1, 2, 3],
	'c"stdClass"' => new stdClass(),
	'c"test"' => new test(),
	'r"STDOUT"' => STDOUT,
	'r"STDERR"' => STDERR,
];

foreach($values as $l_name => $l) {
	foreach($values as $r_name => $r) {
		echo $l_name, ' ', cmp($l, $r), ' ', $r_name, "\n";
    }
}

?>
