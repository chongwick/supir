<?php
$a = array();
$b = new SplObjectStorage();
for ($i = 10000; $i > 0; $i--) {
        $object = new StdClass();
            $a[] = $object;
            $b->offsetSet($object);
}

$c = serialize(array($a, $b));
$d = unserialize($c);

unset($d);
echo "ok";
?>
