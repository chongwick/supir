    key = +"foo"
    def key.reverse() "bar" end
    h = {}
    h[key] = 0
    h.keys[0].reverse.should == "oof"
