    [Proc.new{}, -> {}, proc {}].each { |p|
      p.binding.should.is_a?(Binding)
    }
