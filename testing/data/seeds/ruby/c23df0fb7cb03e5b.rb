    a = Object.new
    b = Object.new
    a.send(:initialize_clone, b, freeze: true).should == a
