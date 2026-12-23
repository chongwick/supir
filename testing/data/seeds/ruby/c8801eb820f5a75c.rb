        file, line = Kernel.instance_method(:tap).source_location
        file.should.start_with?('<internal:')

        loc = nil
        tap { loc = caller(1, 1)[0] }
        # CRuby hides the file which defines the method: https://bugs.ruby-lang.org/issues/20968
        loc.should =~ /\A(<internal:|#{__FILE__}:).*in 'Kernel#tap'\z/
