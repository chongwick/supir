var re = /(?:abc\x7fd|abc\x80e)fghijklmnopq/i;
assertEquals(['abc\x7fdfghijklmnopq'], re.exec("abc\x7fdfghijklmnopq"));
assertEquals(['aBc\x80efghijklmnopq'], re.exec("aBc\x80efghijklmnopq"));
