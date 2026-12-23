    h = { a: 9, c: 4, b: 5, d: 2 }

    select_pairs = []
    reject_pairs = []
    h.dup.select{ |*pair| select_pairs << pair }
    h.reject { |*pair| reject_pairs << pair }

    select_pairs.should == reject_pairs
