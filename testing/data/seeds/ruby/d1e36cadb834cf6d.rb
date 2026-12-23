  class Bug6460
    def m1
      m2 {|e|
        return e
      }
    end

    def m2
      begin
        yield :foo
      ensure
        begin
          begin
            yield :foo
          ensure
            Proc.new
            raise ''
          end
        rescue
        end
      end
    end
  end
  Bug6460.new.m1
