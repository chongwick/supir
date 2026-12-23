        GC.config.should.include?(:implementation)
        GC.config[:implementation].should.is_a?(String)
