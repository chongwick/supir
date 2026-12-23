<?php
$a = array(
    array(1,2,3),
    0,
);
function my_dump($var) {
}
foreach($a as $b) {
    for ($i = 0; $i < 3; $i++) {
        my_dump($b[$i]);
    }
}
?>
