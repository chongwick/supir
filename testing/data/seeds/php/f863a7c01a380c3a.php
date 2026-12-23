<?php
function test() {
    new A(new B(new C(new D(match ([]) { 1 => 2 }))));
}
echo "OK\n";
?>
