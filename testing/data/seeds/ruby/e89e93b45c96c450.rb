    (1..2).dup.should_not.frozen?
    (1..).dup.should_not.frozen?
    Range.new(1, 2).dup.should_not.frozen?
