<?php

class C {
    public array $array;

    public static function identity($x) {
        return $x;
    }

    public function test() {
        return array_map(self::identity(...), $this->array);
    }
}

function test() {
    $c = new C;
    $element = 'qux';
    $c->array = [&$element, &$element];
    var_dump($c->test());
}

test();
test();

?>
