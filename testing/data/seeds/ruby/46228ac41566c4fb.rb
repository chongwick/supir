    acc = []
    [1, 2, 3].to_enum.each { |e| acc << e }
    acc.should == [1, 2, 3]
