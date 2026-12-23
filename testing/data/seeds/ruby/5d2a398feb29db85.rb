    struct = Struct.new(:arg, keyword_init: false)
    struct.keyword_init?.should == false
