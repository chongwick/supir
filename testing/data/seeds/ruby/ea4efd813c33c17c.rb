    h = { a: 2 }
    h.select! { |k,v| v <= 1 }.should.equal? h

    h = { 1 => 2, 3 => 4 }
    all_args_select = []
    h.dup.select! { |*args| all_args_select << args }
    all_args_select.should == [[1, 2], [3, 4]]
