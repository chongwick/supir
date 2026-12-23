<?php
function test() {
    try {
        new Node($a[]->b);
    } catch (Error $e) {
        echo $e->getMessage(), "\n";
    }
    try {
        byVal($a[][0]);
    } catch (Error $e) {
        echo $e->getMessage(), "\n";
    }
}
class Node { function __construct() {} }
function byVal($x) {}
test();
?>
