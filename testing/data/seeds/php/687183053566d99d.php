<?php
function test($name) {
    $arr = ['foo' => 'bar'];
    return ${$name}[(function () {
        return A . B?->prop;
    })()];
}
const A = 'foo';
const B = null;
var_dump(test('arr'));
?>
