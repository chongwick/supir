let obj = { ['\u{D83D}\u{DE0A}']: new Proxy([], {})};
assertEquals('{"\u{D83D}\u{DE0A}":[]}', JSON.stringify(obj));
