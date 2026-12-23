<?php

use Random\Engine\PcgOneseq128XslRr64;

echo serialize(new PcgOneseq128XslRr64(1234));

?>
