    struct = Struct.new(:arg, keyword_init: true)
    struct.keyword_init?.should == true
