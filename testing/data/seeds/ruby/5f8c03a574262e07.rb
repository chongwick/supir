    hash = { count: "hello", __other__: "world" }
    stat = GC.stat(hash)

    stat.should.is_a?(Hash)
    stat.should.equal? hash
    stat[:count].should.is_a?(Integer)
    stat[:__other__].should == "world"
