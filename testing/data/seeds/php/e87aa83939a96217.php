<?php
$i = 'dynamic';
$v = $i . '_';
$s = new SplObjectStorage();
$o1 = new Stdclass;
$o2 = new Stdclass;
var_dump($s[$o1] ?? 'default');
var_dump($s[$o1] ??= $i);
var_dump($s[$o1] ??= null);
var_dump($s[$o1] ??= false);
var_dump($s[$o1] ?? $i);
var_dump(isset($s[$o1]));
var_dump(empty($s[$o1]));
echo "o2\n";
var_dump(isset($s[$o2]));
var_dump(empty($s[$o2]));
$s[$o2] = null;
var_dump($s[$o2] ?? new stdClass());
echo "check isset/empty/contains/offsetExists for null. offsetExists returns true as long as the entry is there.\n";
var_dump(isset($s[$o2]));
var_dump(empty($s[$o2]));
var_dump($s->contains($o2));
var_dump($s->offsetExists($o2));
echo "check isset/empty/contains/offsetExists for false.\n";
$s[$o2] = false;
var_dump(isset($s[$o2]));
var_dump(empty($s[$o2]));
var_dump($s->contains($o2));
var_dump($s->offsetExists($o2));
try {
    $s['invalid'] = 123;
} catch (Error $e) {
    printf("%s: %s\n", $e::class, $e->getMessage());
}
try {
    var_dump(isset($s['invalid']));
} catch (Error $e) {
    printf("%s: %s\n", $e::class, $e->getMessage());
}
$a = &$s[$o1];

var_dump($s);

?>
