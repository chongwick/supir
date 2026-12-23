    %w[a b c].shuffle(random: Random.new(1)).should == %w[a c b]
    (0..10).to_a.shuffle(random: Random.new(10)).should == [2, 6, 8, 5, 7, 10, 3, 1, 0, 4, 9]
