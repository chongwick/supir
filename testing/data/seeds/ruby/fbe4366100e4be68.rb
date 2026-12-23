    a = Object.new
    b = Object.new
    a.send(:initialize_dup, b).should == a
