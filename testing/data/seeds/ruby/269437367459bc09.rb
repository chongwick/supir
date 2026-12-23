    str = +"hello"
    str.concat str, str
    str.should == "hellohellohello"
