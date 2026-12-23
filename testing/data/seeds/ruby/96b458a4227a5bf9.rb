    match = /#{/./}/e.match("\303\251".dup.force_encoding(Encoding::EUC_JP))
    match.to_a.should == ["\303\251".dup.force_encoding(Encoding::EUC_JP)]
