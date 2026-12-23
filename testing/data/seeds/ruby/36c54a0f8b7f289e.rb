    "blablabla".byterindex("bl", 0).should == 0
    "blablabla".byterindex("bl", 1).should == 0
    "blablabla".byterindex("bl", 2).should == 0
    "blablabla".byterindex("bl", 3).should == 3

    "blablabla".byterindex("bla", 0).should == 0
    "blablabla".byterindex("bla", 1).should == 0
    "blablabla".byterindex("bla", 2).should == 0
    "blablabla".byterindex("bla", 3).should == 3

    "blablabla".byterindex("blab", 0).should == 0
    "blablabla".byterindex("blab", 1).should == 0
    "blablabla".byterindex("blab", 2).should == 0
    "blablabla".byterindex("blab", 3).should == 3
    "blablabla".byterindex("blab", 6).should == 3
    "blablablax".byterindex("blab", 6).should == 3

    "blablabla".byterindex("la", 1).should == 1
    "blablabla".byterindex("la", 2).should == 1
    "blablabla".byterindex("la", 3).should == 1
    "blablabla".byterindex("la", 4).should == 4

    "blablabla".byterindex("lab", 1).should == 1
    "blablabla".byterindex("lab", 2).should == 1
    "blablabla".byterindex("lab", 3).should == 1
    "blablabla".byterindex("lab", 4).should == 4

    "blablabla".byterindex("ab", 2).should == 2
    "blablabla".byterindex("ab", 3).should == 2
    "blablabla".byterindex("ab", 4).should == 2
    "blablabla".byterindex("ab", 5).should == 5

    "blablabla".byterindex("", 0).should == 0
    "blablabla".byterindex("", 1).should == 1
    "blablabla".byterindex("", 2).should == 2
    "blablabla".byterindex("", 7).should == 7
    "blablabla".byterindex("", 8).should == 8
    "blablabla".byterindex("", 9).should == 9
    "blablabla".byterindex("", 10).should == 9
