    str = "hello"
    str.prepend str, str
    str.should == "hellohellohello"
