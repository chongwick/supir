    str1 = "test"
    str = String.new(str1)
    str.should.instance_of?(String)
    str.should == str1
    str << "more"
    str.should == "testmore"
