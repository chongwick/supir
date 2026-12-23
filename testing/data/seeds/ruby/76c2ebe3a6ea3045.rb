    { a: :b }.value?(:a).should == false
    { 1 => 2 }.value?(2).should == true
    h = Hash.new(5)
    h.value?(5).should == false
    h = Hash.new { 5 }
    h.value?(5).should == false
