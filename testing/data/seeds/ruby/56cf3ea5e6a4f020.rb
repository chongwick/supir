    "blablabla".byteindex("bl", 0).should == 0
    "blablabla".byteindex("bl", 1).should == 3
    "blablabla".byteindex("bl", 2).should == 3
    "blablabla".byteindex("bl", 3).should == 3

    "blablabla".byteindex("bla", 0).should == 0
    "blablabla".byteindex("bla", 1).should == 3
    "blablabla".byteindex("bla", 2).should == 3
    "blablabla".byteindex("bla", 3).should == 3

    "blablabla".byteindex("blab", 0).should == 0
    "blablabla".byteindex("blab", 1).should == 3
    "blablabla".byteindex("blab", 2).should == 3
    "blablabla".byteindex("blab", 3).should == 3

    "blablabla".byteindex("la", 1).should == 1
    "blablabla".byteindex("la", 2).should == 4
    "blablabla".byteindex("la", 3).should == 4
    "blablabla".byteindex("la", 4).should == 4

    "blablabla".byteindex("lab", 1).should == 1
    "blablabla".byteindex("lab", 2).should == 4
    "blablabla".byteindex("lab", 3).should == 4
    "blablabla".byteindex("lab", 4).should == 4

    "blablabla".byteindex("ab", 2).should == 2
    "blablabla".byteindex("ab", 3).should == 5
    "blablabla".byteindex("ab", 4).should == 5
    "blablabla".byteindex("ab", 5).should == 5

    "blablabla".byteindex("", 0).should == 0
    "blablabla".byteindex("", 1).should == 1
    "blablabla".byteindex("", 2).should == 2
    "blablabla".byteindex("", 7).should == 7
    "blablabla".byteindex("", 8).should == 8
    "blablabla".byteindex("", 9).should == 9
