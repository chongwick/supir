<?php
function test() {
	$a = null;
    for ($i = 0; $i < 10; $i++) {
        $obj = $a = $a;
        $obj = new stdClass;
        $obj->orop1 = 'abc';
    }

    foreach (range(0, 6) as $levels) {
        print "$levels level" . ($levels == C ? "" : "s") . "aaa";
    }

    $obj->prop1 = null;
}
test();
?>
