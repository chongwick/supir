<?php
class HasDestructor {
    public function __destruct() {
        echo "In destructor. Should no longer be accessible in \$s:\n";
        var_dump($GLOBALS['s']);

        throw new RuntimeException("thrown from destructor");
    }
}
$o = new stdClass();
$s = new SplObjectStorage();
$s[$o] = new HasDestructor();
try {
    unset($s[$o]);
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($s);
$s[$o] = new HasDestructor();
try {
    $s->offsetUnset($o);
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($s);
?>
