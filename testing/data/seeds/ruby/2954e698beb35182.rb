        file, line = Kernel.instance_method(:tap).source_location
        file.should.start_with?('<internal:')

        loc = nil
        tap { loc = caller(1, 1)[0] }
        loc.should =~ /\A<internal:.*in 'Kernel#tap'\z/
