    -> {
      obj = Object.new
      catch obj do
        throw obj
      end
    }.should_not.raise(NameError)
