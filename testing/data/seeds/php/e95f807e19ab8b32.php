<?php
$gens = [];
for ($i = 0; $i < 5; $i++) {
    $gens[] = $gens[-1];
}
var_dump($gens);
?>
