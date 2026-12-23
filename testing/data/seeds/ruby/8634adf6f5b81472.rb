    all_args = []
    { 1 => 2, 3 => 4 }.each_pair { |*args| all_args << args }
    all_args.sort.should == [[[1, 2]], [[3, 4]]]
