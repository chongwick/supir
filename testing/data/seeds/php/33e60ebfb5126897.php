<?php

class Test {
	static function methoD() {
        echo "Method called\n";
	}
}

const methoD = 1;
var_dump(methoD);
test::methoD();

?>
