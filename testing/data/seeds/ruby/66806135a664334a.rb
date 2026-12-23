    def foo
      respond_to?(:inspect) # argc: -1
    end
    foo
