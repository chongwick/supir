<?php

class EvilStorage extends SplObjectStorage {
    public function getHash($obj): string {
        global $storage;
        unset($storage[$obj]);
        return spl_object_hash($obj);
    }
}

$storage = new SplObjectStorage();
$storage[new stdClass] = 'foo';

$evil = new EvilStorage();
try {
    $evil->addAll($storage);
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump(count($evil), count($storage));

?>
