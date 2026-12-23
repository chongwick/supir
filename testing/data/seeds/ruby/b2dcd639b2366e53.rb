    "blablabla".byteindex(/BLA/).should == nil

    "blablabla".byteindex(/.{10}/).should == nil
    "blaxbla".byteindex(/.x/, 3).should == nil
    "blaxbla".byteindex(/..x/, 2).should == nil
