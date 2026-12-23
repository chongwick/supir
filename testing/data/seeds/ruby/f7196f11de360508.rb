    /foo/imox.match("foo").to_a.should == ["foo"]
    /foo/imoximox.match("foo").to_a.should == ["foo"]

    -> { eval('/foo/a') }.should.raise(SyntaxError)
