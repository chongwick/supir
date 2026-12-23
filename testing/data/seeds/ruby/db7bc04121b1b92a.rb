    h = { 1 => 2, 3 => 4, 5 => 6, "x" => nil, nil => 5, [] => [] }
    merge_bang_pairs = []
    merge_pairs = []
    h.merge(h) { |*arg| merge_pairs << arg }
    h.merge!(h) { |*arg| merge_bang_pairs << arg }
    merge_bang_pairs.should == merge_pairs
