    sub_range = Class.new(Range).new(1, 2)
    sub_range.should_not.frozen?
