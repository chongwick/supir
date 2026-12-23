    "blablabla".byteindex("B").should == nil
    "blablabla".byteindex("z").should == nil
    "blablabla".byteindex("BLA").should == nil
    "blablabla".byteindex("blablablabla").should == nil
    "blablabla".byteindex("", 10).should == nil

    "hello".byteindex("he", 1).should == nil
    "hello".byteindex("he", 2).should == nil
    "I’ve got a multibyte character.\n".byteindex("\n\n").should == nil
