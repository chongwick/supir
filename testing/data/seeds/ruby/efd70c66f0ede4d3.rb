    "é".gsub("é", "â").should == "â"
    "aé".gsub("é", "â").should == "aâ"
    "éa".gsub("é", "â").should == "âa"
