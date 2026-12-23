      -> {
        eval('autoload_relative :Foo, "foo.rb"')
      }.should.raise(LoadError, /autoload_relative called without file context/)
