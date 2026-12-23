<?php

const FOO = 1;
const G = 0.30000000000000004;

#[Attribute]
class Attr {
    public function __construct(public $x) {}
}

class C {
    const K = 0.30000000000000004;
    const L = FOO / 3;
    const W = 1.0;

    public $p = 0.30000000000000004;

    #[Attr(0.30000000000000004)]
    public function m(
        $a = 0.30000000000000004,
        $b = FOO + 0.30000000000000004,
        $c = [0.1, 1.0, 1e100],
        $d = -0.0,
        $e = INF,
        $f = M_PI,
    ) {}
}

$m = new ReflectionMethod(C::class, 'm');
foreach ($m->getParameters() as $p) {
    echo $p, "\n";
}
echo new ReflectionProperty(C::class, 'p');
echo $m->getAttributes()[0];
echo new ReflectionClassConstant(C::class, 'K');
echo new ReflectionClassConstant(C::class, 'L');
echo new ReflectionClassConstant(C::class, 'W');
echo new ReflectionConstant('G');

?>
