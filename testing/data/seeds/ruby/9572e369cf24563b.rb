    h = {} ; rec = [h] ; h[:x] = rec
    rec.hash.should == [h].hash
    rec.hash.should == [{x: rec}].hash
    # Like above, this is because rec.eql?([{x: rec}])
