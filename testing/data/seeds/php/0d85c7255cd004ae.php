<?php
function foo() {
    try {
        extract(["this"=>42, "a"=>24]);
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    var_dump($a);
}
foo();
?>
