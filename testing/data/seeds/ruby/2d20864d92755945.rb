        source_object = ["foo" + "bar", "foobar"]
        object = Marshal.load(Marshal.dump(source_object), freeze: true)

        object[0].should.equal?(object[1])
