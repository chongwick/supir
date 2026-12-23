<?php
class E extends Exception {}

function outer(#[SensitiveParameter] ...$args) {
    return new E();
}

var_dump(outer(a: 1, b: 'secret')->getTrace()[0]['args']);
?>
