<?php

final class MyClass
{
	private function __construct(
		private \Random\Engine $foo,
		private int $bar = 0,
	) {}

	public static function new(int $bar): self
	{
		$engine = new \Random\Engine\Xoshiro256StarStar(seed: 123);
		return new self(foo: $engine, bar: $bar);
	}
}

MyClass::new(bar: 1);

?>
