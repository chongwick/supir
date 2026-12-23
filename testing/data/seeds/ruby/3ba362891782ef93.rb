    h = {}
    h[:a] = h
    (h.hash == h[:a].hash).should == true
