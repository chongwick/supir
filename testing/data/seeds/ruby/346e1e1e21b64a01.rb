    class DefInitializeDupSpec
      def initialize_dup
      end
    end
    DefInitializeDupSpec.private_instance_methods(false).should.include?(:initialize_dup)
