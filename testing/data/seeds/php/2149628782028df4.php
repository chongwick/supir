<?php
echo "Test base64_decode (output as JSON):\n";
$data = [
    "", "=", "==", "===", "====",
    "V", "V=", "V==", "V===", "V====",
    "VV", "VV=", "VV==", "VV===", "VV====",
    "VVV", "VVV=", "VVV==", "VVV===", "VVV====",
    "VVVV", "VVVV=", "VVVV==", "VVVV===", "VVVV====",
    "=V", "=VV", "=VVV",
    "==V", "==VV", "==VVV",
    "===V", "===VV", "===VVV",
    "====V", "====VV", "====VVV",
    "=VVV", "V=VV", "VV=V", "VVV=",
    "=VVVV", "V=VVV", "VV=VV", "VVV=V", "VVVV=",
    "=VVV=", "V=VV=", "VV=V=", "VVV==",
    "\nVV", "V\nV", "VV\n",
    "\nVV==", "V\nV==", "VV\n==", "VV=\n=", "VV==\n",
    "*VV", "V*V", "VV*",
    "*VV==", "V*V==", "VV*==", "VV=*=", "VV==*",
    "\0VV==", "V\0V==", "VV\0==", "VV=\0=", "VV==\0",
    "\0VVV==", "V\0VV==", "VV\0V==", "VVV\0==", "VVV=\0=", "VVV==\0",
];
foreach ($data as $a) {
    $b = base64_decode($a, false);
    $c = base64_decode($a, true);
    printf("base64 %-16s non-strict %-8s strict %s\n", json_encode($a), json_encode($b), json_encode($c));
}
echo "Done\n";
?>
