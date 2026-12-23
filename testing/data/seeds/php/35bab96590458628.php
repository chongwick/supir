<?php

var_dump(preg_replace_callback('/./', function($matches) {
    var_dump($matches);
    return $matches[0][0];
}, 'abc', -1, $count, PREG_OFFSET_CAPTURE));
echo "\n";

var_dump(preg_replace_callback_array(
    ['/./' => function($matches) {
        var_dump($matches);
        return $matches[0][0];
    }],
    'abc', -1, $count, PREG_OFFSET_CAPTURE)
);
echo "\n";

var_dump(preg_replace_callback('/(a)|(b)/', function($matches) {
    var_dump($matches);
    return $matches[0];
}, 'abc', -1, $count, PREG_UNMATCHED_AS_NULL));
echo "\n";

var_dump(preg_replace_callback_array(
    ['/(a)|(b)/' => function($matches) {
        var_dump($matches);
        return $matches[0];
    }],
    'abc', -1, $count, PREG_UNMATCHED_AS_NULL)
);
echo "\n";

?>
