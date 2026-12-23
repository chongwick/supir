    parens = /^ (?<parens>  (?: \( \g<parens> \) | [^()] )*  ) $/x
    parens.match("((a)(b))c(d)")[0].should == "((a)(b))c(d)"
    parens.match("((a)(b)c(d)").should == nil
