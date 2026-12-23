          begin
            File.birthtime(__FILE__)
          rescue NotImplementedError
            skip
          end

          -> { File.birthtime('/proc') }.should.raise(NotImplementedError, "birthtime is unimplemented on this filesystem")
