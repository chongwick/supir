    rex = /this (?<is>is) [aA] (?<pat>pate?(?<is>rn))/
    rex.named_captures['is'].should == [1,3]
    rex.named_captures['pat'].should == [2]
