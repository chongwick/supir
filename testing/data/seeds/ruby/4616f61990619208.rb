    h = {} ; rec = [h] ; h[:x] = rec
    h.hash.should == {x: rec}.hash
    h.hash.should == {x: [h]}.hash
    # Like above, because h.eql?(x: [h])
