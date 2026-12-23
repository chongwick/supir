    string = +"10"
    string.should_not_receive(:to_f)
    Float(string).should == 10.0
