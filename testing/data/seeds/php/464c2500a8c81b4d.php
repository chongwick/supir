<?php
class A { public function f() {} }
new class extends A { private function f() {} };
?>
