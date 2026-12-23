<?php
function foo($data): array {
    $a = [];
    $n = -1;
    foreach ($data as $d) {
       if ($n >= 0) {
            $a[$n]->x = 2;
       }
       $n++;
       $a[$n] = new stdClass();
       $a[$n]->x = 1;
	}
}
?>
DONE
