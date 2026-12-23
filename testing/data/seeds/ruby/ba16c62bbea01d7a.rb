    hash = Hash.new(1)
    { a: 1 }.replace(hash).default.should == 1
