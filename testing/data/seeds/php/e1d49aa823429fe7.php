<?php

class myIterator implements Iterator {

function current (): mixed { return null; }
function key ( ): mixed { return ""; }
function next ( ): void {}
function rewind ( ): void {}
function valid ( ): bool {}


}

class TestRegexIterator extends RegexIterator{}

$rege = '/^a/';


$r = new TestRegexIterator(new myIterator, $rege);

$r->setPregFlags(PREG_OFFSET_CAPTURE);

var_dump(is_int($r->getPregFlags()));

?>
