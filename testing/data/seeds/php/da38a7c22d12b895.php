<?php

class Clazz {
	#[\Deprecated]
	public const TEST = 'test';
}


$r = new ReflectionClassConstant('Clazz', 'TEST');
var_dump($r->isDeprecated());

?>
