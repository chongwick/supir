        def a; 1; end
        -> a=a() { a }.call.should == 1
