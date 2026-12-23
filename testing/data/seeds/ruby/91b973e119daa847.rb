    "blablabla".byteindex("").should == 0
    "blablabla".byteindex("b").should == 0
    "blablabla".byteindex("bla").should == 0
    "blablabla".byteindex("blabla").should == 0
    "blablabla".byteindex("blablabla").should == 0

    "blablabla".byteindex("l").should == 1
    "blablabla".byteindex("la").should == 1
    "blablabla".byteindex("labla").should == 1
    "blablabla".byteindex("lablabla").should == 1

    "blablabla".byteindex("a").should == 2
    "blablabla".byteindex("abla").should == 2
    "blablabla".byteindex("ablabla").should == 2
