    {}.keys.should == []
    {}.keys.should.is_a?(Array)
    Hash.new(5).keys.should == []
    Hash.new { 5 }.keys.should == []
    { 1 => 2, 4 => 8, 2 => 4 }.keys.should == [1, 4, 2]
    { 1 => 2, 2 => 4, 4 => 8 }.keys.should.is_a?(Array)
    { nil => nil }.keys.should == [nil]
