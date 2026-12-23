        string = Marshal.load(Marshal.dump("foo"), proc { |o| o.upcase }, freeze: true)
        string.should == "FOO"
        string.should_not.frozen?
