<?php

function rcn() {
    $root = new stdClass;
    $end = new stdClass;
    $root->a = [$end];
    $root->b = $root->a;
    unset($end);
    echo serialize($root), "\n";
}

function rcn_rc1() {
    $root = new stdClass;
    $end = new stdClass;
    $root->a = [[$end]];
    $root->b = $root->a;
    unset($end);
    echo serialize($root), "\n";
}

function rcn_properties_ht() {
    $object = new stdClass;
    $object->object = new stdClass;
    $array = (array) $object;
    $root = [$object, $array];
    unset($object);
    unset($array);
    echo serialize($root), "\n";
}

rcn();
rcn_rc1();
rcn_properties_ht();

?>
