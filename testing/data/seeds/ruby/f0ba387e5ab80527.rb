    hsh = {}
    hsh.default_proc = -> k, v { 'lamb' }
    "food!".gsub!(/./, hsh).should == "lamblamblamblamblamb"
