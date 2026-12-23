    m = Module.new do
      module_function
      def initialize() end
      def initialize_copy() end
      def initialize_clone() end
      def initialize_dup() end
      def respond_to_missing?() end
    end

    [:initialize, :initialize_copy, :initialize_clone, :initialize_dup, :respond_to_missing?].each do |method|
      m.public_methods(false).should.include?(method)
      m.private_instance_methods(false).should.include?(method)
    end
