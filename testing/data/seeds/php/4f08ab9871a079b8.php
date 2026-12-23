<?php
function test(string $s, string $k) {
    return $s[$k] ?? "default";
}

foreach (["1", "-1", "1 ", " 1", "1x", "-1x", "9x", "x", "", "1.5", "1.5x", "99999999999999999999"] as $k) {
    echo var_export($k, true), ": ";
    var_dump(test("abc", $k));
}
?>
