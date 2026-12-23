<?php
abstract class A {}
class B extends A {}
class C {}
final class D {}
readonly class E {}
interface I {}

$classes = array("A", "B", "C", "D", "E", "I");

foreach ($classes as $class) {
    $rc = new ReflectionClass($class);
    var_dump($rc->isFinal());
    var_dump($rc->isInterface());
    var_dump($rc->isAbstract());
    var_dump($rc->isReadOnly());
    var_dump($rc->getModifiers());
}
?>
