    hsh = {}
    hsh.default_proc = -> k, v { 'lamb' }
    "food!".sub!(/./, hsh).should == "lambood!"
