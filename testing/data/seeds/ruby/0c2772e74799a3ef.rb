    a = [1, 2, 3]
    a.sort { |x,y| a.should_not.frozen?; x <=> y }
