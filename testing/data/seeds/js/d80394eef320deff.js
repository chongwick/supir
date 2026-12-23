const match = /^[z]?z|[38]/v.exec('aa3aaaaaaaaaaaaaaa');
assertNotNull(match);
assertEquals(2, match.index);
assertEquals('3', match[0]);
