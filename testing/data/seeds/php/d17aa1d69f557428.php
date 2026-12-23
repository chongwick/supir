<?php

$ap = new AppendIterator();
try {
	$ap->__construct();
} catch (\Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

class MyArrayIterator extends ArrayIterator
{
    function rewind(): void
    {
        echo __METHOD__ . "\n";
        parent::rewind();
    }
}

$it = new MyArrayIterator(array(1,2));

foreach($it as $k=>$v) {
    echo "$k=>$v\n";
}

class MyAppendIterator extends AppendIterator
{
    function __construct()
    {
        echo __METHOD__ . "\n";
    }

    function rewind(): void
    {
        echo __METHOD__ . "\n";
        parent::rewind();
    }

    function valid(): bool
    {
        echo __METHOD__ . "\n";
        return parent::valid();
    }

    function append(Iterator $what): void
    {
        echo __METHOD__ . "\n";
        parent::append($what);
    }

    function parent__construct() {
        parent::__construct();
    }
}

$ap = new MyAppendIterator;

try {
    $ap->append($it);
} catch(\Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$ap->parent__construct();

try {
    $ap->parent__construct($it);
} catch(BadMethodCallException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$ap->append($it);
$ap->append($it);
$ap->append($it);

foreach($ap as $k=>$v) {
    echo "$k=>$v\n";
}

?>
