<?php

function test() {
    for ($i = 0; $i < 10; $i++) {
        if ($i != 5) {
            $t = (int) ($i < 5);
            var_dump($t);
        }
    }
}
test();

?>
