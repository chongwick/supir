      m = Module.new do
        module_function

        define_method :initialize do; end
        define_method :initialize_copy do; end
        define_method :initialize_clone do; end
        define_method :initialize_dup do; end
        define_method :respond_to_missing? do; end
      end

      [:initialize, :initialize_copy, :initialize_clone, :initialize_dup, :respond_to_missing?].each do |method|
        m.public_methods(false).should.include?(method)
        m.private_instance_methods(false).should.include?(method)
      end
