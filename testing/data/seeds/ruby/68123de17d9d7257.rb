        file, line = Kernel.instance_method(:tap).source_location
        file.should.start_with?('<internal:')

        loc = nil
        tap { loc = caller_locations(1, 1)[0] }
        loc.label.should == "Kernel#tap"
        # CRuby hides the file which defines the method: https://bugs.ruby-lang.org/issues/20968
        unless loc.path == __FILE__
          loc.path.should.start_with? "<internal:"
        end
