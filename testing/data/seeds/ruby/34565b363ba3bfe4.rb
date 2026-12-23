    rex = /this (?<is>is) [aA] (?<pat>pate?rn)/
    rex.named_captures['is'].should == [1]
    rex.named_captures['pat'].should == [2]
