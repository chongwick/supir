<?php

enum Foo {
	case Bar;

	private function __debugInfo(): array {
		return [];
	}
}

var_dump(Foo::Bar);

?>
