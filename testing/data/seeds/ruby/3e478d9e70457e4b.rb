        range = 'a'..'aa'
        object = Object.new
        def object.to_str; 1; end
        -> {
          range.include?(object)
        }.should.raise(TypeError)
