<?php

namespace {

	#[Attribute]
	class AttrNotNamespace {}

}

namespace A\B {

	#[Attribute]
	class AttrNamespace {}

	class Foo {
	    #[\Attr]
	    public function fn1() {}

	    #[AttrNamespace]
	    public function fn2() {}
	}

	$rm = new \ReflectionMethod(Foo::class, "fn1");
	$attribute = $rm->getAttributes()[0];

	var_dump($attribute->inNamespace());
	var_dump($attribute->getName());
	var_dump($attribute->getNamespaceName());
	var_dump($attribute->getShortName());

	$rm = new \ReflectionMethod(Foo::class, "fn2");
	$attribute = $rm->getAttributes()[0];

	var_dump($attribute->inNamespace());
	var_dump($attribute->getName());
	var_dump($attribute->getNamespaceName());
	var_dump($attribute->getShortName());
}

?>
