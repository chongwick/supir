<?php
class A {
    public function __destruct() {
        echo "destructed\n";
    }
}

function foo($a, $b) {
    return $b;
}

function test($obj, array $arr, $n) {
    $s = 0;
    for ($i = 0; $i < $n; $i++) {
        $s += foo($obj, $arr[$i] % $arr[$i + 1]);
    }
    return $s;
}

$arr = array_merge(array_fill(0, 90, 1), array_fill(0, 10, 0));
$obj = new A;
try {
    test($obj, $arr, 99);
} catch (DivisionByZeroError $e) {
    echo $e->getMessage(), "\n";
}
unset($e);
unset($obj);
echo "after unset\n";
?>
