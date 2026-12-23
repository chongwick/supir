<?php

class C {
    private $p = 1;

    static function testFromC() {
        try {
          $rp = new ReflectionProperty("D", "p");
          var_dump($rp);
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}

class D extends C{
    static function testFromD() {
        try {
          $rp = new ReflectionProperty("D", "p");
          var_dump($rp);
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}

echo "--> Reflect inherited private from global scope:\n";
try {
  $rp = new ReflectionProperty("D", "p");
  var_dump($rp);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "\n--> Reflect inherited private from declaring scope:\n";
C::testFromC();

echo "\n--> Reflect inherited private from declaring scope via subclass:\n";
D::testFromC();

echo "\n--> Reflect inherited private from subclass:\n";
D::testFromD();
?>
