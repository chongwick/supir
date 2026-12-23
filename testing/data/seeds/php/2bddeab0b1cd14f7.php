<?php
class C {
    function __destruct() {
        global $arr;
        $arr["modified"] = "by_destructor";
    }
}

$arr = ["a", new C, "b"];
$replacement = ["replacement1", "replacement2"];

try {
    array_splice($arr, 1, 1, $replacement);
    echo "ERROR: Should have thrown exception\n";
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
