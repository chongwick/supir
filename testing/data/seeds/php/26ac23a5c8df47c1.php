<?php

class TestClass
{
    public function foo() {
    }
}


try {
    echo "Too few arguments:\n";
    $methodInfo = new ReflectionMethod();
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    echo "\nToo many arguments:\n";
    $methodInfo = new ReflectionMethod("TestClass", "foo", true);
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}


try {
    //invalid class
    $methodInfo = new ReflectionMethod("InvalidClassName", "foo");
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}


try {
    //invalid 1st param
    $methodInfo = new ReflectionMethod([], "foo");
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

try{
    //invalid 2nd param
    $methodInfo = new ReflectionMethod("TestClass", []);
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

?>
