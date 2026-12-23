<?php
define('__HUGE_STR', str_repeat("A", 65536));
class __Thrown extends \Exception {
    public $value = null;
}
function __throwable($value) {
    if ($value instanceof \Throwable) {
        return $value;
    }
    $wrapped = new __Thrown(\is_scalar($value) ? (string) $value : \get_debug_type($value));
    $wrapped->value = $value;
    return $wrapped;
}
function __caught($error) {
    return $error instanceof __Thrown ? $error->value : $error;
}
function __assert($actual, $expected = null) {
    if (\func_num_args() < 2) {
        $same = (bool) $actual;
    } elseif (\is_array($actual) && \is_array($expected)) {
        $same = \count($actual) === \count($expected);
    } elseif (\is_array($actual) || \is_array($expected) || \is_object($actual) || \is_object($expected)) {
        $same = \gettype($actual) === \gettype($expected);
    } else {
        $same = $actual == $expected;
    }
    if (!$same) {
        echo "assertion mismatch\n";
    }
    return $same;
}
function __instanceof($value, $class) {
    if (\is_object($class)) {
        $class = \get_class($class);
    }
    return \is_object($value) && \is_string($class) && \is_a($value, $class);
}
function __clone($value) {
    if (!\is_object($value)) {
        return $value;
    }
    try {
        return clone $value;
    } catch (\Throwable $error) {
        return $value;
    }
}
function __ushr($value, $count) {
    $value = (int) $value;
    $count = (int) $count & 63;
    return $count === 0 ? $value : ($value >> $count) & (PHP_INT_MAX >> ($count - 1));
}
function __str($value) {
    if (\is_array($value)) {
        return 'Array(' . \count($value) . ')';
    }
    try {
        return (string) $value;
    } catch (\Throwable $error) {
        return \get_debug_type($value);
    }
}
function __iter($value) {
    if (\is_array($value) || \is_object($value)) {
        return $value;
    }
    return \is_string($value) && $value !== '' ? \str_split($value) : [];
}
function __fields($value) {
    if (\is_array($value) || $value instanceof \ArrayAccess) {
        return $value;
    }
    if ($value instanceof \Traversable) {
        $found = [];
        foreach ($value as $item) {
            $found[] = $item;
            if (\count($found) >= 1024) {
                break;
            }
        }
        return $found;
    }
    return \is_object($value) ? \get_object_vars($value) : [];
}
function __const($name) {
    try {
        return \defined($name) ? \constant($name) : $name;
    } catch (\Throwable $error) {
        return $name;
    }
}
function __key($value) {
    return \is_scalar($value) || $value === null ? $value : \get_debug_type($value);
}
function __classname($value) {
    return \is_object($value) || \is_string($value) ? $value : 'stdClass';
}
function __newable($value) {
    return \is_object($value) || \is_string($value) && \class_exists($value) ? $value : 'stdClass';
}
function __send($__receiver, $__member, ...$__arguments) {
    if (\is_object($__receiver)) {
        if (\is_callable([$__receiver, $__member])) {
            return $__receiver->{$__member}(...$__arguments);
        }
        $__found = \get_object_vars($__receiver)[$__member] ?? null;
    } elseif (\is_array($__receiver)) {
        $__found = $__receiver[$__member] ?? null;
    } else {
        $__found = \is_string($__receiver) && \class_exists($__receiver)
            && \is_callable([$__receiver, $__member]) ? [$__receiver, $__member] : null;
        return $__found === null ? null : $__found(...$__arguments);
    }
    return $__found instanceof \Closure ? $__found(...$__arguments) : null;
}
function __number($value) {
    if (!\is_string($value)) {
        return $value;
    }
    try {
        return \trim($value) === '' ? 0 : @($value + 0);
    } catch (\TypeError $error) {
        return NAN;
    }
}
function __repeat($value, $count) {
    $count = \is_scalar($count) ? \max(0, (int) $count) : 0;
    if (\is_array($value)) {
        $copies = $value === [] ? [] : \array_fill(0, \min($count, \intdiv(65536, \count($value)) + 1), \array_values($value));
        return \array_merge(...$copies);
    }
    $value = __str($value);
    return $value === '' ? '' : \str_repeat($value, \min($count, \intdiv(1048576, \strlen($value)) + 1));
}
function __prop_store($object, $name, $value) {
    if (\is_object($object)) {
        $object->{$name} = $value;
    }
    return $value;
}
class Child0 {
}
class Child1 {
}
class Child2 {
}
class Child3 extends appenditerator {
}
class Child4 extends argumentcounterror {
}
class Child5 extends arithmeticerror {
}
class Child6 {
}
class Child7 extends arrayiterator {
}
class Child8 extends arrayobject {
}
class Child9 extends assertionerror {
}
class Child10 {
}
class Child11 {
}
class Child12 extends badfunctioncallexception {
}
class Child13 extends badmethodcallexception {
}
class Child14 extends cachingiterator {
}
class Child15 extends callbackfilteriterator {
}
class Child16 extends closedgeneratorexception {
}
class Child17 {
}
class Child18 extends compileerror {
}
class Child19 {
}
class Child20 extends dateinterval {
}
class Child21 extends dateperiod {
}
class Child22 extends datetime {
}
class Child23 extends datetimeimmutable {
}
class Child24 {
}
class Child25 extends datetimezone {
}
class Child26 {
}
class Child27 extends delayedtargetvalidation {
}
class Child28 extends deprecated {
}
class Child29 extends directory {
}
class Child30 extends directoryiterator {
}
class Child31 extends divisionbyzeroerror {
}
class Child32 extends domainexception {
}
class Child33 extends domattr {
}
class Child34 extends domcdatasection {
}
class Child35 extends domcharacterdata {
}
class Child36 {
}
class Child37 extends domcomment {
}
class Child38 extends domdocument {
}
class Child39 extends domdocumentfragment {
}
class Child40 extends domdocumenttype {
}
class Child41 extends domelement {
}
class Child42 extends domentity {
}
class Child43 extends domentityreference {
}
class Child44 {
}
class Child45 extends domimplementation {
}
class Child46 extends domnamednodemap {
}
class Child47 extends domnamespacenode {
}
class Child48 extends domnode {
}
class Child49 extends domnodelist {
}
class Child50 extends domnotation {
}
class Child51 {
}
class Child52 extends domprocessinginstruction {
}
class Child53 extends domtext {
}
class Child54 extends domxpath {
}
class Child55 extends emptyiterator {
}
class Child56 extends error {
}
class Child57 extends errorexception {
}
class Child58 extends exception {
}
class Child59 {
}
class Child60 {
}
class Child61 {
}
class Child62 extends filesystemiterator {
}
class Child63 {
}
class Child64 extends finfo {
}
class Child65 {
}
class Child66 extends globiterator {
}
class Child67 {
}
class Child68 extends infiniteiterator {
}
class Child69 {
}
class Child70 {
}
class Child71 extends invalidargumentexception {
}
class Child72 {
}
class Child73 {
}
class Child74 extends iteratoriterator {
}
class Child75 extends jsonexception {
}
class Child76 {
}
class Child77 extends lengthexception {
}
class Child78 extends libxmlerror {
}
class Child79 extends limititerator {
}
class Child80 extends logicexception {
}
class Child81 extends multipleiterator {
}
class Child82 extends nodiscard {
}
class Child83 extends norewinditerator {
}
class Child84 {
}
class Child85 {
}
class Child86 {
}
class Child87 {
}
class Child88 extends outofboundsexception {
}
class Child89 extends outofrangeexception {
}
class Child90 extends overflowexception {
}
class Child91 extends override {
}
class Child92 extends parentiterator {
}
class Child93 extends parseerror {
}
class Child94 extends pdo {
}
class Child95 extends pdoexception {
}
class Child96 {
}
class Child97 extends pdostatement {
}
class Child98 extends phar {
}
class Child99 extends phardata {
}
class Child100 extends pharexception {
}
class Child101 extends pharfileinfo {
}
class Child102 extends php_user_filter {
}
class Child103 extends phptoken {
}
class Child104 extends rangeexception {
}
class Child105 extends recursivearrayiterator {
}
class Child106 extends recursivecachingiterator {
}
class Child107 extends recursivecallbackfilteriterator {
}
class Child108 extends recursivedirectoryiterator {
}
class Child109 {
}
class Child110 {
}
class Child111 extends recursiveiteratoriterator {
}
class Child112 extends recursiveregexiterator {
}
class Child113 extends recursivetreeiterator {
}
class Child114 extends reflection {
}
class Child115 extends reflectionattribute {
}
class Child116 extends reflectionclass {
}
class Child117 extends reflectionclassconstant {
}
class Child118 extends reflectionenum {
}
class Child119 extends reflectionenumbackedcase {
}
class Child120 extends reflectionenumunitcase {
}
class Child121 extends reflectionexception {
}
class Child122 extends reflectionextension {
}
class Child123 {
}
class Child124 extends reflectionfunction {
}
class Child125 {
}
class Child126 {
}
class Child127 extends reflectionintersectiontype {
}
class Child128 extends reflectionmethod {
}
class Child129 extends reflectionnamedtype {
}
class Child130 extends reflectionobject {
}
class Child131 extends reflectionparameter {
}
class Child132 extends reflectionproperty {
}
class Child133 {
}
class Child134 extends reflectiontype {
}
class Child135 extends reflectionuniontype {
}
class Child136 extends reflectionzendextension {
}
class Child137 {
}
class Child138 extends regexiterator {
}
class Child139 {
}
class Child140 extends runtimeexception {
}
class Child141 {
}
class Child142 {
}
class Child143 {
}
class Child144 {
}
class Child145 extends sessionhandler {
}
class Child146 {
}
class Child147 {
}
class Child148 {
}
class Child149 {
}
class Child150 extends simplexmlelement {
}
class Child151 extends simplexmliterator {
}
class Child152 {
}
class Child153 extends sodiumexception {
}
class Child154 extends spldoublylinkedlist {
}
class Child155 extends splfileinfo {
}
class Child156 extends splfileobject {
}
class Child157 extends splfixedarray {
}
class Child158 {
}
class Child159 extends splmaxheap {
}
class Child160 extends splminheap {
}
class Child161 extends splobjectstorage {
}
class Child162 {
}
class Child163 extends splpriorityqueue {
}
class Child164 extends splqueue {
}
class Child165 extends splstack {
}
class Child166 {
}
class Child167 extends spltempfileobject {
}
class Child168 extends stdclass {
}
class Child169 {
}
class Child170 {
}
class Child171 {
}
class Child172 {
}
class Child173 {
}
class Child174 {
}
class Child175 extends typeerror {
}
class Child176 extends underflowexception {
}
class Child177 extends unexpectedvalueexception {
}
class Child178 extends unhandledmatcherror {
}
class Child179 {
}
class Child180 extends valueerror {
}
class Child181 {
}
class Child182 {
}
class Child183 {
}
class Child184 extends xmlreader {
}
class Child185 extends xmlwriter {
}
class Child186 extends xsltprocessor {
}
