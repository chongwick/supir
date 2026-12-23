    a = ENV.to_a
    a.is_a?(Array).should == true
    a.size.should == ENV.size
    a.each { |k,v| ENV[k].should == v }

    a.first.should.is_a?(Array)
    a.first.size.should == 2
