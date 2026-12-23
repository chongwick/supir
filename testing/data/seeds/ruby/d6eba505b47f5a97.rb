    all_args = []
    { 1 => 2, 3 => 4 }.keep_if { |*args| all_args << args }
    all_args.should == [[1, 2], [3, 4]]
