    "ZZABCD".unpack1('x3C', offset: 2).should == "ABCD".unpack('x3C')[0]
    "ZZZZaG9nZWZ1Z2E=".unpack1("m", offset: 4).should == "hogefuga"
    "ZA".unpack1("B*", offset: 1).should == "01000001"
