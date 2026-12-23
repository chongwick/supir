    h1 = { 1 => 2, 3 => 4, 5 => 6 }
    h2 = { 1 => 7 }
    merge_pairs = []
    h1.merge(h2).each_pair { |k, v| merge_pairs << [k, v] }
    merge_pairs.should == [[1,7], [3, 4], [5, 6]]
