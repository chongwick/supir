    assert_nothing_raised do
      begin
        Thread.handle_interrupt(Object => :never){
          Thread.current.raise RuntimeError.new("have to be rescued")
          break
        }
      rescue
      end
      _dummy_for_check_ints=nil
    end
