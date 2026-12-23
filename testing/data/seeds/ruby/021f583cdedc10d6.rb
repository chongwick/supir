    h1 = {}
    h2 = {}
    merge_pairs = []
    expected_pairs = []
    (1..100).each { |x| h1[x] = x; h2[101 - x] = x; expected_pairs << [x, 101 - x] }
    h1.merge(h2).each_pair { |k, v| merge_pairs << [k, v] }
    merge_pairs.should == expected_pairs
