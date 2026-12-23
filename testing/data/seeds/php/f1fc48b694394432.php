<?php
var_dump(preg_replace_callback('/(.)(.)(.)/', static function ($matches) {
    debug_zval_dump($matches);
    return '';
}, 'abc'));

var_dump(preg_replace_callback_array(['/(.)(.)(.)/' => static function ($matches) {
    debug_zval_dump($matches);
    return '';
}], 'abc'));
?>
