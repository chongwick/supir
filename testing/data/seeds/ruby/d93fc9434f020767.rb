        :symbol[/(sy)(mb)(ol)/, 0]
        $~[0].should == "symbol"
        $~[1].should == "sy"
        $~[2].should == "mb"
        $~[3].should == "ol"
