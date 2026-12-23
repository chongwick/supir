<?php

class TestSomeUndef {
	public int $a;
	public int $b;
	public int $c;
	public int $d;
}

class TestAllUndef {
	public int $a;
}

$x = new TestSomeUndef;
$x->b = 1;
$x->c = 2;

var_dump(reset($x));
var_dump(current($x));
var_dump(end($x));

var_dump(reset($x));
var_dump(next($x));

var_dump(end($x));
var_dump(prev($x));

var_dump(key($x));
var_dump(current($x));

$x = new TestAllUndef;
var_dump(key($x));
var_dump(current($x));

$x->a = 1;
var_dump(key($x));
var_dump(current($x));
reset($x);
var_dump(key($x));
var_dump(current($x));

?>
