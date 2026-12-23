    key = +"foo"
    h = {}
    h[key] = 0
    key << "bar"

    h.should == { "foo" => 0 }
    h.keys[0].should.frozen?
