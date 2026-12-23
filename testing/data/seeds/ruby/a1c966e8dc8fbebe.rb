    match = /#{/./}/s.match("\303\251".dup.force_encoding(Encoding::Windows_31J))
    match.to_a.should == ["\303".dup.force_encoding(Encoding::Windows_31J)]
