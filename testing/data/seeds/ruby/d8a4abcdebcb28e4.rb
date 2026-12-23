    a = Object.new
    b = Object.new
    a.send(:initialize_clone, b).should == a
