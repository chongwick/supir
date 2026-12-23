    srand(123)
    %w[a b c d e f g h i j k].shuffle.should == %w[a e f h i j d b g k c]
