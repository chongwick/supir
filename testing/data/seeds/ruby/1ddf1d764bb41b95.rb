    h = {} ; h[:x] = h
    h.hash.should == {x: h}.hash
    h.hash.should == {x: {x: h}}.hash
    # This is because h.eql?(x: h)
    # Remember that if two objects are eql?
    # then the need to have the same hash.
    # Check the Hash#eql? specs!
