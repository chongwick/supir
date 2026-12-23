    "blablabla".byterindex("B").should == nil
    "blablabla".byterindex("z").should == nil
    "blablabla".byterindex("BLA").should == nil
    "blablabla".byterindex("blablablabla").should == nil

    "hello".byterindex("lo", 0).should == nil
    "hello".byterindex("lo", 1).should == nil
    "hello".byterindex("lo", 2).should == nil

    "hello".byterindex("llo", 0).should == nil
    "hello".byterindex("llo", 1).should == nil

    "hello".byterindex("el", 0).should == nil
    "hello".byterindex("ello", 0).should == nil

    "hello".byterindex("", -6).should == nil
    "hello".byterindex("", -7).should == nil

    "hello".byterindex("h", -6).should == nil
